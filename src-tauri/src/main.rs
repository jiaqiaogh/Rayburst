#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    #[cfg(windows)]
    {
        let mut args = std::env::args_os().skip(1);
        if args.next().as_deref() == Some(std::ffi::OsStr::new("--prepare-install")) {
            let result = match (args.next(), args.next()) {
                (Some(directory), None) => {
                    rayburst_lib::prepare_install(std::path::Path::new(&directory))
                }
                _ => Err("Expected one installation directory".into()),
            };
            if let Err(error) = result {
                eprintln!("{error}");
                std::process::exit(1);
            }
            return;
        }
    }
    #[cfg(all(windows, target_arch = "x86_64", not(debug_assertions)))]
    {
        if let Err(error) = portable::prepare() {
            eprintln!("{error}");
            std::process::exit(1);
        }
    }
    rayburst_lib::run()
}

#[cfg(all(windows, target_arch = "x86_64", not(debug_assertions)))]
mod portable {
    use std::{fs, io, path::Path, process::Command, thread, time::Duration};
    fn retry(mut action: impl FnMut() -> io::Result<()>) -> io::Result<()> {
        for _ in 0..120 {
            match action() {
                Ok(()) => return Ok(()),
                Err(_) => thread::sleep(Duration::from_millis(500)),
            }
        }
        action()
    }
    pub fn prepare() -> io::Result<()> {
        let exe = std::env::current_exe()?;
        let mut args = std::env::args_os().skip(1);
        match args.next().as_deref().and_then(|a| a.to_str()) {
            Some("--replace-portable") => {
                let target = args.next().ok_or_else(|| io::Error::other("Missing target"))?;
                let target = Path::new(&target);
                // Wait for the old process, including deferred shutdown, before relaunching.
                if let Some(pid) = args.next() {
                    let pid: u32 = pid.to_str().and_then(|s| s.parse().ok()).ok_or_else(|| io::Error::other("Invalid update parent PID"))?;
                    use windows_sys::Win32::System::Threading::{OpenProcess, WaitForSingleObject};
                    use windows_sys::Win32::Foundation::CloseHandle;
                    unsafe {
                        let handle = OpenProcess(0x00100000, 0, pid);
                        if !handle.is_null() {
                            let result = WaitForSingleObject(handle, 120_000);
                            CloseHandle(handle);
                            if result != 0 { return Err(io::Error::other("Old Rayburst process did not exit")); }
                        } else {
                            let error = io::Error::last_os_error();
                            if error.raw_os_error() != Some(87) { return Err(error); }
                        }
                    }
                }
                if !exe.file_name().is_some_and(|n| n == "Rayburst.exe")
                    || !exe.parent().and_then(|p| p.file_name()).and_then(|n| n.to_str())
                        .is_some_and(|n| n.starts_with("rayburst-update-"))
                    || exe.parent().and_then(Path::parent) != target.parent()
                {
                    return Err(io::Error::other("Invalid portable update staging path"));
                }
                let windows = std::env::var_os("SystemRoot")
                    .ok_or_else(|| io::Error::other("Missing SystemRoot"))?;
                let powershell = Path::new(&windows)
                    .join("System32/WindowsPowerShell/v1.0/powershell.exe");
                let backup = target.with_extension("exe.previous");
                retry(|| fs::rename(target, &backup))?;
                if let Err(error) = fs::copy(&exe, target) {
                    let _ = fs::remove_file(target);
                    let _ = fs::rename(&backup, target);
                    return Err(error);
                }
                // Delegate launch to Explorer, not to the updater's process environment.
                // A separate helper removes the staged executable after this process exits.
                use std::os::windows::process::CommandExt;
                let script = r#"
$ErrorActionPreference = 'Stop'
$parentId = [int]$env:RAYBURST_UPDATE_PID
$target = $env:RAYBURST_UPDATE_TARGET
$staged = $env:RAYBURST_UPDATE_STAGED
$backup = $env:RAYBURST_UPDATE_BACKUP
$parent = Get-Process -Id $parentId -ErrorAction SilentlyContinue
if ($parent) { $parent.WaitForExit() }
$shell = New-Object -ComObject Shell.Application
$shell.ShellExecute($target, '', (Split-Path -LiteralPath $target -Parent), 'open', 1)
for ($i = 0; $i -lt 120; $i++) {
    try {
        Remove-Item -LiteralPath $staged -Force -ErrorAction Stop
        break
    } catch { Start-Sleep -Milliseconds 500 }
}
if (-not (Test-Path -LiteralPath $staged)) {
    Remove-Item -LiteralPath (Split-Path -LiteralPath $staged -Parent) -ErrorAction SilentlyContinue
}
Remove-Item -LiteralPath $backup -Force -ErrorAction SilentlyContinue
"#;
                if let Err(error) = Command::new(powershell)
                    .args(["-NoProfile", "-NonInteractive", "-Command", script])
                    .env("RAYBURST_UPDATE_PID", std::process::id().to_string())
                    .env("RAYBURST_UPDATE_TARGET", target)
                    .env("RAYBURST_UPDATE_STAGED", &exe)
                    .env("RAYBURST_UPDATE_BACKUP", &backup)
                    .creation_flags(0x08000000)
                    .spawn()
                {
                    let _ = fs::remove_file(target);
                    let _ = fs::rename(&backup, target);
                    return Err(error);
                }
                std::process::exit(0);
            }
            Some("--cleanup-portable") => {
                if let (Some(staged), Some(backup)) = (args.next(), args.next()) {
                    let staged = std::path::PathBuf::from(staged);
                    let backup = std::path::PathBuf::from(backup);
                    // Only remove the updater's own temporary directory and backup.
                    if staged.file_name().is_some_and(|n| n == "Rayburst.exe")
                        && staged.parent().and_then(|p| p.file_name()).and_then(|n| n.to_str()).is_some_and(|n| n.starts_with("rayburst-update-"))
                        && staged.parent().and_then(|p| p.parent()) == exe.parent()
                        && backup == exe.with_extension("exe.previous") {
                        thread::spawn(move || {
                            let _ = retry(|| fs::remove_file(&staged));
                            if let Some(dir) = staged.parent() { let _ = fs::remove_dir(dir); }
                            let _ = fs::remove_file(backup);
                        });
                    }
                }
            }
            _ => {}
        }
        rayburst_lib::portable_assets::prepare()?;
        Ok(())
    }
}
