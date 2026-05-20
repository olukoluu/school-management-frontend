import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (<section className="flex justify-between items-center h-screen">
    <div className='w-1/2 flex flex-col justify-center items-center'>
      <h1 className="text-4xl font-black text-[#4A90E2]">KINDRED ACADEMY</h1>
      <h2 className='text-3xl font-bold'>School Management System</h2>
      <p className="font-medium px-10 mt-4 text-center">A modern, intuitive ecosystem designed to simplify complex school operations.</p>
      <div className="flex font-bold mt-4 gap-4">
        <Link href={'/auth/login'} className='border bg-[#4A90E2] text-white p-2 px-4 rounded'>Login</Link>
        <Link href={'/auth/register'} className='border text-[#4A90E2] p-2 px-4 rounded'>Register</Link>
      </div>
    </div>
    <div className='w-2/3'>
    <img src="/hero.jpg" alt="Hero"/>
    </div>
  </section>);
}
