import { ReactNode } from "react";
import PublicHeader from "./PublicHeader";
import TopContactBar from "./TopContactBar";

const PublicLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicHeader />
      <main className="flex-1 pb-12">{children}</main>
      <footer className="fixed bottom-0 left-0 w-full z-50 border-t border-border bg-background">
        <TopContactBar />
      </footer>
    </div>
  );
};

export default PublicLayout;
