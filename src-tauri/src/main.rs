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
                let backup = target.with_extension("exe.previous");
                retry(|| fs::rename(target, &backup))?;
                if let Err(error) = fs::copy(&exe, target) {
                    let _ = fs::remove_file(target);
                    let _ = fs::rename(&backup, target);
                    return Err(error);
                }
                if let Err(error) = Command::new(target).arg("--cleanup-portable").arg(&exe).arg(&backup).spawn() {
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
        let root = exe.parent().ok_or_else(|| io::Error::other("Missing application directory"))?;
        let assets: &[(&str, &[u8])] = &[
            ("aria2-next.exe", include_bytes!("../binaries/aria2-next-x86_64-pc-windows-msvc.exe")),
            ("rayburst-browser-launcher.exe", include_bytes!("../generated-binaries/rayburst-browser-launcher-x86_64-pc-windows-msvc.exe")),
            ("data/ed2k-bootstrap/server.met", include_bytes!("../data/ed2k-bootstrap/server.met")),
            ("data/ed2k-bootstrap/nodes.dat", include_bytes!("../data/ed2k-bootstrap/nodes.dat")),
            ("data/bt-peer-blocklist.txt", include_bytes!("../data/bt-peer-blocklist.txt")),
            ("data/dbip-country-lite.mmdb", include_bytes!("../data/dbip-country-lite.mmdb")),
            ("native-messaging/manifests/chromium.json", include_bytes!("../native-messaging/manifests/chromium.json")),
            ("native-messaging/manifests/firefox.json", include_bytes!("../native-messaging/manifests/firefox.json")),
        ];
        for (name, bytes) in assets {
            let path = root.join(name);
            if fs::read(&path).ok().as_deref() == Some(*bytes) { continue; }
            if let Some(parent) = path.parent() { fs::create_dir_all(parent)?; }
            fs::write(path, bytes)?;
        }
        Ok(())
    }
}
