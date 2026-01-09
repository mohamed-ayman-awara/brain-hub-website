import {} from 'react'
import Hero from '../Components/Hero'
import AboutUs from './About_Us'
import WhyChooseUs from './Choose_Us'
import Courses from './Courses'

export default function Home() {
    return (
        <>
            <Hero/>
            <AboutUs/>
            <WhyChooseUs/>
            <Courses/>
        </>
    )
}
