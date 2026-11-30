const Footer = () => {
    return (
        <footer className="border-t border-border/40 pb-10 pt-8">
            <div className="container flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="font-anton text-lg tracking-tight text-foreground">
                    Chethana
                </p>
                <div className="dot-divider-x sm:hidden max-w-[120px]" />
                <p className="text-muted-foreground text-sm">
                    Thanks for stopping by.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
