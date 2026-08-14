import Link from 'next/link';
import Image from 'next/image';
import LoginForm from './components/loginform';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4 relative overflow-hidden">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-gray-200 relative z-10 flex flex-col md:flex-row overflow-hidden min-h-[700px]">

        <section className="hidden md:flex md:w-1/2 flex-col p-10 bg-yellow-120 relative">

          <div className="flex items-center gap-3">
            <Image src="/vocafe.png" alt="Vocafe Logo" width={40} height={40} className="rounded-lg shadow-md bg-white p-1" />
            <span className="text-yellow-60 font-bold tracking-widest text-lg">VOCAFE</span>
          </div>


          <div className="flex-1 flex flex-col justify-center items-start mt-8">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-yellow-60 leading-tight mb-12">
              Brewing your <br />
              <span className="inline-block mt-2 text-white drop-shadow-md">perfect day</span> <br />
              one cup at a time
            </h1>


            <Image src="/login.svg" alt="Login Illustration" width={350} height={350} className="object-contain self-center w-full max-w-[350px]" />
          </div>

        </section>


        <section className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">

          <div className="w-full max-w-md mx-auto">
            <div className="mb-8 text-center md:text-left">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2 flex items-center justify-center md:justify-start gap-2">
                Good to see you back! <span>☕</span>
              </h2>
            </div>

            <LoginForm />

            <div className="mt-8 text-center text-sm text-slate-400">
              First time here?{' '}
              <Link href="/" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                Sign Up
              </Link>
            </div>

          </div>

        </section>

      </div>
    </div>
  );
}
