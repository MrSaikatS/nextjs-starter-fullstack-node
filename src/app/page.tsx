import { buttonVariants } from "@/components/shadcnui/button";
import ToastButton from "@/components/ToastButton";

const Home = () => {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Next.js Starter Fullstack
      </h1>

      <p className="max-w-prose text-lg text-pretty text-muted-foreground">
        Production-ready fullstack Next.js starter template
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        <a
          href="https://github.com/MrSaikatS/nextjs-starter-fullstack-node"
          className={buttonVariants({ size: "lg" })}>
          View on GitHub
        </a>
        <a
          href="https://nextjs.org/docs"
          className={buttonVariants({ variant: "outline", size: "lg" })}>
          Next.js docs
        </a>
        <ToastButton />
      </div>
    </main>
  );
};

export default Home;
