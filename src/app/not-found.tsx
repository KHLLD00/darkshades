import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <main className="section">
      <div className="grid-page">
        <p className="label col-span-4 text-ash md:col-span-12">404</p>
        <h1 className="display col-span-4 mt-5 text-[56px] md:col-span-12 md:text-[96px]">Page not found</h1>
        <div className="col-span-4 mt-10 md:col-span-12">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </main>
  );
}
