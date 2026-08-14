

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex w-full">
      <main className="flex-1 flex flex-col w-full">
        {children}
      </main>
    </div>
  );
}
