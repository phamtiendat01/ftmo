import Layout from 'Layout'
import ProductSlider from './ProductSlider';
import ProductContent from './ProductContent';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './styles.scss'



function Products() {
	const data1 = [
		{
			img:'./images//numerlogist/sp-slider-main-1.jpg',
			bg:'./images/numerlogist/bg-main-1.png',
			title:'Your Monthly Astrology Forecast',
			subTitle:'Personalized 30 Day Astro-Forecast',
			content:'<p>The Monthly Astrology Forecast is your personal guide to the most pivotal and profound astrological events happening each month. Discover exactly what you can expect over the next 30 days so you can anticipate problems, better cope with change, and look forward to all the wonderful surprises Ahead.</p>',
			href:'/sign-up'
		},
		{
			img:'./images//numerlogist/sp-slider-main-2.jpg',
			bg:'./images/numerlogist/bg-main-2.png',
			title:'Your Monthly Astrology Forecast',
			subTitle:'Personalized 30 Day Astro-Forecast',
			content:'<p>The Monthly Astrology Forecast is your personal guide to the most pivotal and profound astrological events happening each month. Discover exactly what you can expect over the next 30 days so you can anticipate problems, better cope with change, and look forward to all the wonderful surprises Ahead.</p>',
			href:'/sign-up'
		},
		{
			img:'./images//numerlogist/sp-slider-main-3.jpg',
			bg:'./images/numerlogist/bg-main-3.png',
			title:'Your Monthly Astrology Forecast',
			subTitle:'Personalized 30 Day Astro-Forecast',
			content:'<p>The Monthly Astrology Forecast is your personal guide to the most pivotal and profound astrological events happening each month. Discover exactly what you can expect over the next 30 days so you can anticipate problems, better cope with change, and look forward to all the wonderful surprises Ahead.</p>',
			href:'/sign-up'
		},
		{
			img:'./images//numerlogist/sp-slider-main-4.jpg',
			bg:'./images/numerlogist/bg-main-4.png',
			title:'Your Monthly Astrology Forecast',
			subTitle:'Personalized 30 Day Astro-Forecast',
			content:'<p>The Monthly Astrology Forecast is your personal guide to the most pivotal and profound astrological events happening each month. Discover exactly what you can expect over the next 30 days so you can anticipate problems, better cope with change, and look forward to all the wonderful surprises Ahead.</p>',
			href:'/sign-up'
		},
		{
			img:'./images//numerlogist/sp-slider-main-5.jpg',
			bg:'./images/numerlogist/bg-main-5.png',
			title:'Your Monthly Astrology Forecast',
			subTitle:'Personalized 30 Day Astro-Forecast',
			content:'<p>The Monthly Astrology Forecast is your personal guide to the most pivotal and profound astrological events happening each month. Discover exactly what you can expect over the next 30 days so you can anticipate problems, better cope with change, and look forward to all the wonderful surprises Ahead.</p>',
			href:'/sign-up'
		},
	]
	return ( 
		<Layout>
			<div className='numerologist-product'>
				<ProductSlider/>
				<h1 className='title-product'>My Product</h1>
				<ProductContent data={data1}/>
				<h1 className='title-product'>YOUR RECOMMENDATIONS</h1>
				<ProductContent data={data1}/>
			</div>
		</Layout>
	 );
}

export default Products;