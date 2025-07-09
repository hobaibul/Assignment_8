import React from 'react';
import Banner from '../Components/Banner';
import { useLoaderData } from 'react-router';
import DoctorsContainer from '../Components/DoctorsContainer';
import DoctorBanner from '../Components/DoctorBanner';
import CounterUp from '../Components/CounterUp';

const Home = () => {
    const data = useLoaderData();
    //console.log(data)
    return (
        <div>
            <Banner></Banner>
            <DoctorBanner></DoctorBanner>
            <DoctorsContainer doctors={data} />
            <CounterUp></CounterUp>
        </div>
    );
};

export default Home;