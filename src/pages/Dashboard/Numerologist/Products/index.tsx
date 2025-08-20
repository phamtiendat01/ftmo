import Layout from 'Layout'
import ProductSlider from './ProductSlider';
import ProductContent from './ProductContent';
import ProductContent2 from './ProductContent2';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './styles.scss'
import { useEffect, useState } from 'react';
import { mixGetV1 } from 'services/mixin';
import ScrollUnlocker from 'components/FixScroll/ScrollUnlocker';

interface productProps {
	id: number
	title: string
	subtitle: string
	point_price: number
	locale: string
	image: string
	description: string
	numbers: {
		life_path: number
	}
	created_at: string
	updated_at: string
	introduction: string | null
	bonuses: any
	point_price_formatted: string
	image_url: string
}

function Products() {

	const [products, setProducts] = useState<productProps[]>([])
	const [boughtProducts, setBoughtProducts] = useState<productProps[]>([])
	const [product2, setProducts2] = useState<productProps[]>([])

	const getRecommend = async () => {
		const localData = localStorage.getItem('user')

		if (localData) {
			const data = JSON.parse(localData)
			const dataDate = data.birthday !== null ? data.birthday : ''
			const getDate = formatDate(dataDate)
			const res = await mixGetV1(`/api/v1/be/products?locale=en&date_of_birth=${getDate}`)

			const res2 = await mixGetV1(`/api/v1/be/featured_products?locale=en&page=1&limit=3&date_of_birth=${getDate}`)

			if (res.status) {
				setProducts(res.data.items)
				// console.log(res.data.items)
				// setProducts2(res.data.items.slice(0, 3))
			}

			if (res2.status) {
				setProducts2(res2.data.items)
			}
		}
	}

	const getBoughtProducts = async () => {
		const localData = localStorage.getItem('user')

		if (localData) {
			const data = JSON.parse(localData)
			const res = await mixGetV1(`/api/v1/be/orders?locale=en&user_id=${data.id}`)

			if (res.status) {

				const handleData = res.data.items.map((item: any) => ({
					created_at: item.created_at,
					description: item.product ? item.product.description : '',
					id: item.product ? item.product.id : '',
					image: item.product ? item.product.image : '',
					image_url: item.product ? item.product.image : '',
					subtitle: item.product ? item.product.subtitle : '',
					title: item.product ? item.product.title : '',
					updated_at: item.updated_at
				}))

				setBoughtProducts(handleData)
			}
		}
	}

	function formatDate(dateStr: string) {
		const date = new Date(dateStr);
		const day = String(date.getDate()).padStart(2, "0");
		const month = String(date.getMonth() + 1).padStart(2, "0");
		const year = date.getFullYear();
		return `${day}/${month}/${year}`;
	}

	useEffect(() => {
		getRecommend()
		getBoughtProducts()
	}, [])

	return (
		<Layout>
			<ScrollUnlocker />
			<div className='numerologist-product'>
				{product2.length > 0 && <ProductSlider products={product2} />}
				<h1 className='title-product'>My Product</h1>
				<ProductContent data={boughtProducts} typeC={1} />
				<h1 className='title-product'>YOUR RECOMMENDATIONS</h1>
				<ProductContent2 data={products} typeC={2} />
			</div>
		</Layout>
	);
}

export default Products;