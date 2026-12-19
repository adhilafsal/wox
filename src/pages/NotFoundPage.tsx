import { Button } from '../components/ui/Button';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — WOX Lubricants',
    description: 'The requested page could not be found.',
  });

  return (
    <section className="min-h-[80vh] bg-[#16161D] text-[#F6F3F1] flex items-center pt-32 pb-20">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 text-center">
        <p className="font-display text-[clamp(5rem,16vw,11rem)] leading-none text-[#43101F] select-none">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl text-white">
          PAGE NOT FOUND
        </h1>
        <p className="mt-4 text-[1rem] text-[#F6F3F1]/70 max-w-md mx-auto">
          The page you are looking for doesn’t exist or may have moved.
        </p>
        <div className="mt-9 flex justify-center gap-4">
          <Button to="/" variant="primary" size="md">
            Return Home
          </Button>
          <Button to="/products" variant="ghostLight" size="md" showArrow={false}>
            View Products
          </Button>
        </div>
      </div>
    </section>
  );
}
