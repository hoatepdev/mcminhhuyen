export function Footer() {
  return (
    <footer className="bg-charcoal px-6 py-8 text-ivory/50 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-2 text-xs tracking-wide sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Minh Huyền. Bảo lưu mọi quyền.</p>
        <p>Đài Phát thanh và Truyền hình Hà Nội</p>
      </div>
    </footer>
  )
}
