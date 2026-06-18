interface MarketingLayoutProps {
    children: React.ReactNode
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
    return (
        <div className="scrollbar-thin flex min-h-screen flex-col">
            {/*<Navbar />*/}
            <main className="flex-1">{children}</main>
        </div>
    )
}
