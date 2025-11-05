import { useEffect, useRef, useState } from 'react';
import Button from './Button';
import { TiLocationArrow } from 'react-icons/ti';
import { useWindowScroll } from 'react-use';
// can use gsap and useEffect to animate the navbar moving up , but the fade in and out effect acheived throug css is enough for now and even better 
// import gsap from 'gsap';

const navItems = ['Nexus', 'Vault', 'Prologue', 'About', 'Contact'];

const Navbar = () => {
    
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);
    const [isIndicatorActive, setIsIndicatorActive] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isNavVisible, setIsNavVisible] = useState(true);

    const navContainerRef = useRef(null);
    const audioElementRef = useRef(null); 

    const { y : currentScrollY } = useWindowScroll();

    useEffect(() => {

        if(currentScrollY===0){
            setIsNavVisible(true);
            navContainerRef.current?.classList.remove('floating-nav');
        } else if (currentScrollY > lastScrollY) {
            setIsNavVisible(false);
            navContainerRef.current?.classList.remove('floating-nav');
        } else if (currentScrollY < lastScrollY) {
            setIsNavVisible(true);
            navContainerRef.current?.classList.add('floating-nav');
        }

        setLastScrollY(currentScrollY);
    }, [currentScrollY]);

    // useEffect(() => {
    //     gsap.to(navContainerRef.current, {
    //         y: isNavVisible ? 0 : -100,
    //         opacity: isNavVisible ? 1 : 0,
    //         duration: 0.5,
    //     });
    // }, [isNavVisible]);

    const toggleAudio = () => {
        setIsAudioPlaying(!isAudioPlaying);
        setIsIndicatorActive(!isIndicatorActive);
    };
  
    useEffect(() => {
        if(isAudioPlaying){
            audioElementRef.current?.play();
        } else {
            audioElementRef.current?.pause();
        }

    }, [isAudioPlaying]);

    return (
        <div ref={navContainerRef} className={`fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6 ${isNavVisible ? 'visible' : 'invisible'} ${isNavVisible ? 'opacity-100' : 'opacity-0'}`}>
            
            <header className='absolute top-1/2 w-full -translate-y-1/2'>
                <nav className='flex size-full items-center justify-between p-4'>
                    <div className='flex items-center gap-7'>
                        
                        <img 
                            src='/img/logo.png'
                            alt='Zentry Logo'
                            className='w-10'
                        />
                        
                        <Button
                            id="products-button"
                            title='Products'
                            rightIcon={<TiLocationArrow/>}
                            containerClass='bg-blue-50 md:flex hidden items-center gap-1 justify-center'
                        />
                    </div>

                    <div className='flex items-center h-4'>
                        <div className='hidden md:block'>
                            {navItems.map((item, index) => (
                                <a 
                                    className='nav-hover-btn'
                                    key={index}
                                    href={`#${item.toLowerCase()}`}
                                >
                                    {item}
                                </a>
                            ))}
                        </div>

                        <button 
                            className='ml-10 flex items-center space-x-0.5 cursor-pointer'
                            onClick={toggleAudio}
                        >
                            <audio 
                                ref={audioElementRef}
                                className='hidden'
                                src='/audio/loop.mp3'
                                loop 
                            />
                                {[1,2,3,4].map((bar)=>(
                                    <div
                                        key={bar}
                                        className={`indicator-line ${isIndicatorActive ? 'active' : ''}`}
                                        style={{ animationDelay: `${bar * 0.1}s` }}
                                    />
                                ))}
                        </button>        

                    </div>
                </nav>
            </header>

        </div>
    )
}

export default Navbar