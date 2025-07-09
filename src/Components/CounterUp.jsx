import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import img1 from '../assets/success-doctor.png';
import img2 from '../assets/success-review.png';
import img3 from '../assets/success-patients.png';
import img4 from '../assets/success-staffs.png';

const StatCard = ({ img, name, end }) => {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: false, // animate again when scrolled in
  });

  return (
    <div ref={ref} className="bg-white p-12 w-[250px] rounded-2xl  shadow-md">
      <img className="w-12 mb-5" src={img} alt={name} />
      <h1 className="text-5xl font-bold mb-5">
        {inView ? <CountUp start={0} end={end} duration={3} /> : 0}+
      </h1>
      <p className="font-bold text-gray-500">{name}</p>
    </div>
  );
};

const CounterUp = () => {
  return (
    <div className="p-10 bg-gray-50">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">We Provide Best Medical Services</h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Our team of expert doctors brings years of experience, compassion, and dedication to ensure accurate diagnosis, effective treatment.
        </p>
      </div>

      <div className="flex flex-wrap gap-5 justify-center">
        <StatCard img={img1} name="Total Doctors" end={199} />
        <StatCard img={img2} name="Total Reviews" end={474} />
        <StatCard img={img3} name=" Patients" end={8000} />
        <StatCard img={img4} name="Total Staffs" end={300} />
      </div>
    </div>
  );
};

export default CounterUp;
