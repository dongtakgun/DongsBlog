import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children, }: { children: React.ReactNode; }) {
  return (
    <html lang="ko">
      <body>
        <header className="blog-header">
          <div className="header-container">
            <h1 className="logo"><Link href="/">Dong's Blog</Link></h1>
            <nav className="nav-menu">
              <Link href="/write">글 작성</Link>
              <Link href="/search">검색</Link>
            </nav>
          </div>
        </header>
        <main>
          {children}
        </main>
        <footer className="blog-footer">
          <p className="blog-footer-text">@김동현</p>
          <p className="blog-footer-text">dkdldkdl00@naver.com</p>
          <p className="blog-footer-text">010-9448-3501</p>
          <Link className="blog-footer-text" href="https://github.com/dongtakgun">github</Link>
          <Link className="blog-footer-text" href="https://www.notion.so/265aba56c5538016b33dc0e99a50752e?source=copy_link">notion</Link>
        </footer>
      </body>
    </html>
  )
}
