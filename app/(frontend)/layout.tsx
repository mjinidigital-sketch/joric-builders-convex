import { Suspense } from "react";
import Footer from "@/components/footer";
import { Navbar35 } from "@/components/navbar35";
import Topbar from "@/components/topbar";
import FloatingContact from "@/components/FloatingContact";


export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

    return(
         <div className="relative z-0">
            <Topbar />
             <Suspense fallback={null}>
               <Navbar35 />
             </Suspense>
            <main className="relative z-0">
              {children}
            </main>
            <Footer />
            <FloatingContact />
         </div>

    )

}