export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          
          <div>
            <h3 className="text-xl font-serif font-bold text-foreground mb-4">Health to Wealth</h3>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Helping families build wealth with confidence and clarity through personalized financial planning and institutional expertise.
            </p>
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">Registered Name: <span className="font-normal text-muted-foreground">Shaily Ahuja</span></p>
              <p className="text-sm font-medium text-foreground">Certification: <span className="font-normal text-muted-foreground">AMFI Registered Mutual Fund Distributor | ARN-179602</span></p>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border">
            <h4 className="font-semibold text-foreground mb-4">Registration Details</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                Shaily Ahuja, MFD (EUIN- E361774) registered with <a href="https://www.njwealth.in" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">NJ Wealth</a> (ARN-0155)
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                Shaily Ahuja, MFD (EUIN- E361774) registered with <a href="https://www.prudentcorporate.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">Prudent Corporate Services</a> (ARN-9992)
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                Shaily Ahuja, MFD (EUIN- E361774) registered with <a href="https://www.centricity.co.in" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">Centricity WealthTech Pvt Ltd</a> (ARN-189274)
              </li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-xs text-muted-foreground max-w-2xl">
            <strong>Disclaimer:</strong> Mutual Fund investments are subject to market risks. Please read all scheme related documents carefully before investing. Past performance is not indicative of future returns.
          </p>
          <p className="text-xs text-muted-foreground flex-shrink-0">
            © {new Date().getFullYear()} Health to Wealth Financial Consultancy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
