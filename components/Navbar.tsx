import Link from 'next/link';

const Navbar = () => {
    return (
        <nav className="navbar flex items-center justify-between p-4">
            <Link href="/">
                <p className="text-2xl font-bold text-gradient cursor-pointer">JobFit AI</p>
            </Link>
            <Link href="/upload" className="bg-[#B5B4D9] p-2 rounded-2xl text-white w-fit">
                Upload Resume
            </Link>
        </nav>
    )
}

export default Navbar;
