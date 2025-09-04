"use client"; // we make it a client component because we are using useState and useEffect

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { signIn, signOut, useSession, getProviders } from 'next-auth/react';

const Nav = () => {
    const { data: session } = useSession(); // we rename data to session for better understanding

    const [providers, setProviders] = useState(null); // providers are like google, github etc that are used for authentication
    const [toggleDropdown, setToggleDropdown] = useState(false); // to toggle the dropdown menu in mobile view

    useEffect(() => {
        const setUpProviders = async () => { // we create an async function because getProviders is an async function
            const response = await getProviders(); // we await the response from getProviders
            setProviders(response); // we set the providers state to the response we got from getProviders
        };
        setUpProviders(); // we call the async function we created above
    }, []);

    return (
        <nav className='flex-between w-full mb-16 pt-3'>
            <Link href='/' className='flex gap-2 flex-center'>
                {/* Image is a next.js special component */}
                <Image
                    src={session?.user?.image || '/assets/images/logo.svg'}
                    alt='logo'
                    width={30}
                    height={30}
                    className='object-contain'
                />
                <p className="logo_text">Promptopia</p>
            </Link>

            {/* Desktop Navigation */}
            <div className="sm:flex hidden">
                {session?.user ? (
                    <div className="flex gap-3 md:gap-5">
                        <Link href={'/create-prompt'} className='black_btn'>
                            create Post
                        </Link>
                        <button type='button' onClick={signOut} className='outline_btn'> {/* sign out button */}
                            Sign Out
                        </button>

                        <Link href={'/profile'}>
                            <Image
                                src={session?.user?.image || '/assets/images/logo.svg'}
                                width={37}
                                height={37}
                                className='rounded-full'
                                alt='profile'
                            />
                        </Link>
                    </div>
                ) : (
                    <>
                        {providers ? (
                            Object.values(providers).map((provider) => (
                                <button
                                    type='button'
                                    key={provider.name}
                                    onClick={() => signIn(provider.id)}
                                    className='black_btn'
                                >
                                    {/* we call signIn function with the provider id when the button is clicked */}
                                    Sign In with {provider.name}
                                </button>
                            ))
                        ) : (
                            <p>Loading providers...</p> // fallback while providers are loading
                        )}
                    </>
                )}
            </div>

            {/* Mobile Navigation */}
            <div className="sm:hidden flex relative">
                {session?.user ? (
                    <div className="flex">
                        <Image
                            src={session?.user?.image || '/assets/images/logo.svg'}
                            width={37}
                            height={37}
                            className='rounded-full'
                            alt='profile'
                            onClick={() => setToggleDropdown(prev => !prev)} // we toggle the dropdown menu when the profile image is clicked
                        />

                        {toggleDropdown && ( // if toggleDropdown is true, we show the dropdown menu
                            <div className="dropdown">
                                <Link href={'/profile'} className='dropdown_link' onClick={() => setToggleDropdown(false)}> {/* My Profile link */}
                                    My Profile
                                </Link>
                                <Link href={'/create-prompt'} className='dropdown_link' onClick={() => setToggleDropdown(false)}> {/* Create Prompt link */}
                                    Create Prompt
                                </Link>
                                <button type='button' onClick={() => { setToggleDropdown(false); signOut(); }} className='mt-5 w-full black_btn'> {/* Sign Out button */}
                                    Sign Out
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        {providers ? (
                            Object.values(providers).map((provider) => (
                                <button
                                    type='button'
                                    key={provider.name}
                                    onClick={() => signIn(provider.id)}
                                    className='black_btn'
                                >
                                    {/* we call signIn function with the provider id when the button is clicked */}
                                    Sign In with {provider.name}
                                </button>
                            ))
                        ) : (
                            <p>Loading providers...</p> // fallback while providers are loading
                        )}
                    </>
                )}
            </div>
        </nav>
    );
};

export default Nav;
