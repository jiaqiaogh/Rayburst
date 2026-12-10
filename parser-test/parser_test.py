import tkinter as tk
from tkinter import ttk
import threading, queue, time, json
from yt_dlp import YoutubeDL

VERSION = "1.0.0"
URLS = [
    "https://www.olevod.com/player/vod/2-79446-1.html",
    "https://gz360.tv/videoDetail/50260?episode=2",
    "https://chinaq.fun/tv-cn/202621503/ep1.html",
    "https://www.xiaobaotv.tv/movie/play/35269810-3-1.html",
]
events = queue.Queue()

class Logger:
    def debug(self, msg): events.put(("log", msg))
    def warning(self, msg): events.put(("log", "WARNING: " + msg))
    def error(self, msg): events.put(("log", "ERROR: " + msg))

def probe(url):
    start = time.monotonic()
    events.put(("log", "\n=== " + url + " ==="))
    try:
        with YoutubeDL({"logger": Logger(), "skip_download": True,
                        "noplaylist": True, "socket_timeout": 15,
                        "retries": 0, "extractor_retries": 0,
                        "quiet": True}) as engine:
            info = engine.extract_info(url, download=False)
        if not info:
            raise ValueError("No extraction result")
        entries = info.get("entries") if info.get("_type") in ("playlist", "multi_video") else [info]
        count = 0
        for entry in entries or []:
            if not entry: continue
            events.put(("log", "Title: " + str(entry.get("title", ""))))
            for f in entry.get("formats") or [entry]:
                if not f.get("url") or f.get("has_drm") or f.get("vcodec") == "none":
                    continue
                events.put(("log", json.dumps({k: f.get(k) for k in
                    ("format_id", "ext", "protocol", "height", "url")}, ensure_ascii=False)))
                count += 1
        status = f"{count} candidate(s)" if count else "No media candidate"
    except Exception as exc:
        status = "Failed: " + str(exc)
    events.put(("log", f"{status} | {time.monotonic()-start:.2f}s"))

def worker(urls):
    try:
        for url in urls: probe(url)
    finally:
        events.put(("done", ""))

def run(urls):
    urls = [u.strip() for u in urls if u.strip().startswith(("https://", "http://"))]
    if not urls: return
    single.config(state="disabled")
    batch.config(state="disabled")
    threading.Thread(target=worker, args=(urls,), daemon=True).start()

def poll():
    while True:
        try: kind, value = events.get_nowait()
        except queue.Empty: break
        if kind == "done":
            single.config(state="normal")
            batch.config(state="normal")
        else:
            output.insert("end", value + "\n")
            output.see("end")
    root.after(100, poll)

if __name__ == "__main__":
    root = tk.Tk()
    root.title("Parser-Test " + VERSION)
    root.geometry("1000x650")
    url = ttk.Combobox(root, values=URLS)
    url.set(URLS[0])
    url.pack(fill="x", padx=10, pady=10)
    bar = ttk.Frame(root)
    bar.pack(fill="x", padx=10)
    single = ttk.Button(bar, text="Test URL", command=lambda: run([url.get()]))
    single.pack(side="left")
    batch = ttk.Button(bar, text="Test all four", command=lambda: run(URLS))
    batch.pack(side="left", padx=8)
    ttk.Button(bar, text="Clear", command=lambda: output.delete("1.0", "end")).pack(side="left")
    frame = ttk.Frame(root)
    frame.pack(fill="both", expand=True, padx=10, pady=10)
    output = tk.Text(frame, wrap="word")
    scroll = ttk.Scrollbar(frame, command=output.yview)
    output.configure(yscrollcommand=scroll.set)
    scroll.pack(side="right", fill="y")
    output.pack(side="left", fill="both", expand=True)
    root.after(100, poll)
    root.mainloop()
