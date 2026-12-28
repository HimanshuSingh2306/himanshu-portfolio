import { Container } from "@/components/container";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <Container>
      <main className="py-section">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <p className="font-mono text-label uppercase tracking-widest text-accent">
            Project Index
          </p>
          <ThemeToggle />
        </div>
        <h1 className="mt-10 text-display leading-tight font-extrabold tracking-tight">
          {profile.name}
        </h1>
        <p className="mt-3 text-muted md:text-lg">{profile.role}</p>
      </main>
    </Container>
  );
}
