import { Card } from 'antd';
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
                <div className='order-box'>
                    <Card 
                        title={
                            <>
                            Click The Button Below &amp; Pay Only{" "}
                            <span className="price-old overlay">$29.99</span>{" "}
                            <span className="price-new">$14.99</span> For Your Personality Decoder Today
                            </>
                        }
                        variant="borderless" 
                        style={{ width: 650 }}
                    >
                        <button className='btn-order'>order now</button>
                        <div className='text'>
                            <img className='icon-block' src='/images/numerlogist/lock.png' alt='icon-block'/>
                            <span>All orders are processed on a secure server</span>
                        </div>
                        <div className='pay-list'>
                            <img className='pay-item' src='/images/numerlogist/method_image_1.png' alt='pay-item' />
                            <img className='pay-item' src='/images/numerlogist/method_image_2.png' alt='pay-item' />
                            <img className='pay-item' src='/images/numerlogist/method_image_3.png' alt='pay-item' />
                            <img className='pay-item' src='/images/numerlogist/method_image_4.jpg' alt='pay-item' />
                        </div>
                        <div className='secure'>
                            <img className='secure-img' src='/images/numerlogist/mcafee-icon.png' alt='secure-img'/>
                        </div>
                        <div className='order-info'>
                            <img src='/images/numerlogist/guarantee-1-year.png' className='info-img' alt='info-img'/>
                            <span>Order now and you’ll have your complete 36-page Personality Decoder sent to you within seconds. We know you’ll get tremendous value from this detailed analysis but, if for any reason you decide that you're not 100% satisfied with your report, just send us an email at support@numerologist.com within <strong>365 days of your date of purchase</strong> - and we'll refund you, no questions asked.</span>
                        </div>
                    </Card>
                </div>
            </div>
        </Layout>
     );
}

export default ProductDetail;