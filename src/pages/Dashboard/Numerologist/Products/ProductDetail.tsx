import Layout from 'Layout'
import {dataHTML} from './MockData'
import './styles.scss'

function ProductDetail() {
    return ( 
        <Layout>
            <div className='numer-product-detail'>
                <header>
                    <div className='detail-sub-title'>
                        8/3/8/6/7 = the sacred code of a life and personality so unique, it can only belong to you...
                    </div>
                    <div className='detail-title'>
                        <span>Ta, Surely By Now You’re Well Aware of What A Unique, Beautiful & Infinitely Powerful Creature You Are…</span>
                    </div>
                </header>
                <div className='detail-container' dangerouslySetInnerHTML={{ __html: dataHTML }}></div>
            </div>
        </Layout>
     );
}

export default ProductDetail;