import { Button } from '@/components/ui/button';
import { HardHat } from 'lucide-react';

export default function CTA() {
  return (
    <>
      {/* Gradient CTA Section */}
      <div className="relative overflow-hidden py-16 md:py-24">
        <div className="from-primary/20 via-primary/10 to-background absolute inset-0 bg-gradient-to-r"></div>
        <div className="relative z-10 container mx-auto px-4 md:px-6 2xl:max-w-[1400px]">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-2">
             <span className="px-4 text-xs font-medium bg-accent text-background px-2 py-1 rounded-md uppercase tracking-wider shadow-md flex items-center gap-2">
                  NCA Licensed Construction Contractors
                </span>
            <div className="max-w-3xl space-y-4">
              <h2 className="text-3xl font-black sm:text-4xl md:text-5xl text-primary">
                Ready to bring your construction project to life?
              </h2>
              <p className="text-muted-foreground mx-auto max-w-[700px] md:text-xl">
                From custom residential builds to commercial renovations, Joric Builders delivers quality craftsmanship on time and on budget.
              </p>
            </div>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="shadow-md" render={<a href="#quote" />} nativeButton={false}>
                Request a Free Quote
              </Button>
              <Button size="lg" variant="outline" className="border border-accent bg-background/80 shadow-sm backdrop-blur-sm text-accent" render={<a href="#projects" />} nativeButton={false}>
                View Our Projects
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* End Gradient CTA Section */}
    </>
  );
}
