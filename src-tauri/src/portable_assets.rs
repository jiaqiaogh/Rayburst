//! Embedded Windows portable runtime assets. No writes beside the main executable.
use std::{fs, io, path::PathBuf};

pub fn runtime_root() -> io::Result<PathBuf> {
    let root = dirs::data_local_dir().ok_or_else(|| io::Error::other("Local application data unavailable"))?;
    Ok(root.join("Rayburst").join("runtime").join(env!("CARGO_PKG_VERSION")))
}

pub fn prepare() -> io::Result<()> {
        let root = runtime_root()?;
        let assets: &[(&str, &[u8])] = &[
            ("aria2-next.exe", include_bytes!("../binaries/aria2-next-x86_64-pc-windows-msvc.exe")),
            ("rayburst-browser-launcher.exe", include_bytes!("../generated-binaries/rayburst-browser-launcher-x86_64-pc-windows-msvc.exe")),
            ("data/ed2k-bootstrap/server.met", include_bytes!("../data/ed2k-bootstrap/server.met")),
            ("data/ed2k-bootstrap/nodes.dat", include_bytes!("../data/ed2k-bootstrap/nodes.dat")),
            ("data/bt-peer-blocklist.txt", include_bytes!("../data/bt-peer-blocklist.txt")),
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

pub fn browser_host_root() -> io::Result<PathBuf> {
    Ok(dirs::data_local_dir().ok_or_else(|| io::Error::other("Local application data unavailable"))?.join("Rayburst").join("BrowserHost"))
}

pub fn prepare_browser_host() -> io::Result<()> {
    use std::io::Write;
    let root = browser_host_root()?;
    let assets: &[(&str, &[u8])] = &[
        ("rayburst-browser-launcher.exe", include_bytes!("../generated-binaries/rayburst-browser-launcher-x86_64-pc-windows-msvc.exe")),
        ("native-messaging/manifests/chromium.json", include_bytes!("../native-messaging/manifests/chromium.json")),
        ("native-messaging/manifests/firefox.json", include_bytes!("../native-messaging/manifests/firefox.json")),
    ];
    for (name, bytes) in assets {
        let path = root.join(name);
        if fs::read(&path).ok().as_deref() == Some(*bytes) { continue; }
        let parent = path.parent().ok_or_else(|| io::Error::other("Missing browser host directory"))?;
        fs::create_dir_all(parent)?;
        let mut file = tempfile::NamedTempFile::new_in(parent)?;
        file.write_all(bytes)?;
        file.persist(&path).map_err(|e| e.error)?;
    }
    Ok(())
}
