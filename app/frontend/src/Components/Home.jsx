import { useEffect } from 'react';

const Home = () => {
    useEffect(() => {
        window.location.replace('/hukum.html');
    }, []);

    return null;
};

export default Home;
