import { Card } from 'antd';
import Layout from 'Layout'
import './styles.scss'
import { useParams } from "react-router-dom";
import { mixGetV1, mixPostV1, mixPostV3 } from 'services/mixin';
import { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js"
import { Helmet } from 'react-helmet-async';


function ProductDetail() {

    const { id } = useParams<{ id: string }>();
    const [userId, setUserId] = useState<number>()
    const [detailData, setDetailData] = useState<any>()
    const [desc, setDesc] = useState<any>()
    const [orderId, setOrderId] = useState<string>('')
    const [paymentId, setPaymentId] = useState<number>()

    const getData = async () => {
        const res = await mixGetV1(`/api/v1/be/products/${id}`)

        if (res.status) {
            setDetailData(res.data)
            const getDesc = res.data.description ? JSON.parse(res.data.description) : ''
            setDesc(getDesc)
        }
    }

    // IMPORTANT: Use LIVE client ID for production
    const initialOptions = {
        "clientId": "AZFX-UaOLaMkQqwVbbt7w0cInOZ5uANZ6UMrh4OY0mL0eA3m_ZSpXt1ubhu6F_Jn9EDbVgKqUIom8ZYH", // LIVE Client ID
        "enable-funding": "venmo",
        "disable-funding": "",
        "buyer-country": "VN",
        currency: "USD",
        "data-page-type": "product-details",
        components: "buttons",
        "data-sdk-integration-source": "developer-studio",
    };


    const [message, setMessage] = useState("")

    const handleBuy = async () => {
        const localeData = localStorage.getItem('user')

        if (localeData) {
            const idData = JSON.parse(localeData).id

            const res = await mixPostV1('/api/v1/be/orders/purchase-with-points', {
                "user_id": idData,
                "product_id": id
            })

            if (res.status) {
                toast.success('Purchased product successfully', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });
            } else {
                toast.error('Purchase failed', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });
            }
        } else {
            toast.error('Failed to load data locale', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
        }
    }

    const scrollToOrderBox = () => {
        document.getElementById("order-box")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, []);

    useEffect(() => {
        const localeData = localStorage.getItem('user')

        if (localeData) {
            const idData = JSON.parse(localeData).id
            setUserId(idData)
        }
        getData()
    }, [])

    return (
        <Layout>
            <Helmet>
                <title>{detailData?.title}</title>
                <meta name="description" content={detailData?.subtitle} />
            </Helmet>
            <div className='numer-product-detail'>
                <header>
                    <div className='detail-sub-title'>
                        {desc?.title}
                    </div>
                    <div className='detail-title'>
                        <span>{detailData?.title}</span>
                    </div>
                </header>
                {/* <div className='detail-container' dangerouslySetInnerHTML={{ __html: desc?.description }}></div> */}
                <div className="wrap-section-bodies">
                    {desc?.map((item2: any, index: number) => (
                        <div className='section-body' key={index}>
                            {item2.title && <h3>{item2.title}</h3>}
                            <div className={`wrap-content-detail ${item2.position === 'Left' && 'left'} ${item2.position === 'Right' && 'right'} ${item2.position === 'Top' && 'top'} ${item2.position === 'Bottom' && 'bottom'}`}>
                                <img src={`${item2.image}`} loading='lazy' alt={item2.title} style={{ display: item2.position === 'NoImage' ? 'none' : 'block' }} />
                                <div dangerouslySetInnerHTML={{ __html: item2.content }} />
                            </div>
                            {item2.hasButton && (<div className='wrap-button'>
                                <button onClick={scrollToOrderBox}>
                                    <span>Unlock My Personalized Report</span>
                                    <img src="/images/animationclick.gif" loading='lazy' alt="Animation Click" />
                                </button>
                            </div>)}
                        </div>
                    ))}
                </div>
                <div id="order-box" className='order-box'>
                    <Card
                        title={
                            <>
                                Click The Button Below &amp; Pay Only{" "}
                                <span className="price-old " style={{
                                    textDecoration: 'line-through',
                                    textDecorationColor: '#e74c3c',
                                }}>$29.99</span>{" "}
                                <span className="price-new">${detailData?.point_price}</span> For Your Personality Decoder Today
                            </>
                        }
                        variant="borderless"
                        style={{ width: 650 }}
                    >
                        {/* <button className='btn-order' onClick={handleBuy}>order now</button> */}
                        <PayPalScriptProvider options={initialOptions}>
                            <PayPalButtons
                                style={{
                                    shape: "rect",
                                    layout: "vertical",
                                    color: "gold",
                                    label: "paypal",
                                }}
                                createOrder={async () => {
                                    try {
                                        console.log('Creating PayPal order...');
                                        const orderData = await mixPostV3('/api/v1/be/orders/paypal/create', {
                                            user_id: userId,
                                            product_id: Number(id),
                                            return_url: `${window.location.origin}/numerologist-products`,
                                            cancel_url: `${window.location.origin}/numerologist-products/${id}`,
                                            quantity: 1
                                        });

                                        console.log('Create order response:', orderData);

                                        if (orderData?.status) {
                                            setOrderId(orderData.data.order_id);
                                            setPaymentId(orderData.data.payment_id);
                                            
                                            // Log the PayPal approval URL for debugging
                                            console.log('PayPal Order ID:', orderData.data.order_id);
                                            console.log('PayPal Approval URL:', orderData.data.approval_url);
                                            
                                            return orderData.data.order_id;
                                        } else {
                                            const errorDetail = orderData?.error || orderData?.details?.[0];
                                            const errorMessage = errorDetail
                                                ? typeof errorDetail === 'string' 
                                                    ? errorDetail 
                                                    : `${errorDetail.issue || ''} ${errorDetail.description || ''} ${orderData.debug_id ? `(${orderData.debug_id})` : ''}`
                                                : 'Failed to create PayPal order';

                                            console.error('PayPal order creation failed:', errorMessage);
                                            toast.error(`PayPal Error: ${errorMessage}`, {
                                                position: "top-right",
                                                autoClose: 5000,
                                                hideProgressBar: false,
                                                closeOnClick: false,
                                                pauseOnHover: true,
                                                draggable: true,
                                                progress: undefined,
                                                theme: "light",
                                            });
                                            throw new Error(errorMessage);
                                        }
                                    } catch (error) {
                                        console.error('CreateOrder error:', error);
                                        setMessage(`Could not initiate PayPal Checkout: ${error}`);
                                        throw error;
                                    }
                                }}
                                onApprove={async (data, actions) => {
                                    try {
                                        console.log('PayPal order approved, capturing payment...');
                                        console.log('Order ID from state:', orderId);
                                        console.log('Payment ID from state:', paymentId);
                                        
                                        // Use orderId from state (already set in createOrder)
                                        const captureData = await mixPostV3('/api/v1/be/orders/paypal/capture', {
                                            paypal_order_id: orderId,
                                            payment_id: paymentId,
                                        });

                                        console.log('Capture response:', captureData);

                                        if (captureData?.status) {
                                            // Success
                                            toast.success('Payment successful! Your order has been processed.', {
                                                position: "top-right",
                                                autoClose: 3000,
                                                hideProgressBar: false,
                                                closeOnClick: false,
                                                pauseOnHover: true,
                                                draggable: true,
                                                progress: undefined,
                                                theme: "light",
                                            });
                                            
                                            setMessage(`Transaction successful: ${captureData.data.capture_id}`);
                                            
                                            // Redirect after success
                                            setTimeout(() => {
                                                window.location.href = `${window.location.origin}/numerologist-products`;
                                            }, 2000);
                                        } else {
                                            // Handle error
                                            const errorDetail = captureData?.error;
                                            
                                            if (errorDetail?.capture_error?.includes('INSTRUMENT_DECLINED')) {
                                                toast.error('Your payment method was declined. Please try another payment method.', {
                                                    position: "top-right",
                                                    autoClose: 5000,
                                                    hideProgressBar: false,
                                                    closeOnClick: false,
                                                    pauseOnHover: true,
                                                    draggable: true,
                                                    progress: undefined,
                                                    theme: "light",
                                                });
                                                return actions.restart();
                                            }
                                            
                                            throw new Error(errorDetail?.capture_error || 'Payment capture failed');
                                        }
                                    } catch (error) {
                                        console.error('Payment error:', error);
                                        toast.error(`Payment failed: ${error}`, {
                                            position: "top-right",
                                            autoClose: 5000,
                                            hideProgressBar: false,
                                            closeOnClick: false,
                                            pauseOnHover: true,
                                            draggable: true,
                                            progress: undefined,
                                            theme: "light",
                                        });
                                        setMessage(`Sorry, your transaction could not be processed: ${error}`);
                                    }
                                }}
                                onError={(err) => {
                                    console.error('PayPal Buttons error:', err);
                                    toast.error('PayPal encountered an error. Please try again.', {
                                        position: "top-right",
                                        autoClose: 5000,
                                        hideProgressBar: false,
                                        closeOnClick: false,
                                        pauseOnHover: true,
                                        draggable: true,
                                        progress: undefined,
                                        theme: "light",
                                    });
                                }}
                                onCancel={(data) => {
                                    console.log('Payment cancelled by user');
                                    toast.info('Payment cancelled. You can try again when ready.', {
                                        position: "top-right",
                                        autoClose: 3000,
                                        hideProgressBar: false,
                                        closeOnClick: false,
                                        pauseOnHover: true,
                                        draggable: true,
                                        progress: undefined,
                                        theme: "light",
                                    });
                                }}
                            />
                        </PayPalScriptProvider>

                        {message && (
                            <div className="mt-3 text-center">
                                <p className="text-sm">{message}</p>
                            </div>
                        )}

                        <div className='text mt-2'>
                            <img className='icon-block' src='/images/numerlogist/lock.png' alt='icon-block' />
                            <span>All orders are processed on a secure server</span>
                        </div>
                        <div className='pay-list'>
                            <img className='pay-item' src='/images/numerlogist/method_image_1.png' alt='pay-item' />
                            <img className='pay-item' src='/images/numerlogist/method_image_2.png' alt='pay-item' />
                            <img className='pay-item' src='/images/numerlogist/method_image_3.png' alt='pay-item' />
                            <img className='pay-item' src='/images/numerlogist/method_image_4.jpg' alt='pay-item' />
                        </div>
                        <div className='secure'>
                            <img className='secure-img' src='/images/numerlogist/mcafee-icon.png' alt='secure-img' />
                        </div>
                        <div className='order-info'>
                            <img src='/images/numerlogist/guarantee-1-year.png' className='info-img' alt='info-img' />
                            <span>Order now and you'll have your complete 36-page Personality Decoder sent to you within seconds. We know you'll get tremendous value from this detailed analysis but, if for any reason you decide that you're not 100% satisfied with your report, just send us an email at support@numerologist.com within <strong>365 days of your date of purchase</strong> - and we'll refund you, no questions asked.</span>
                        </div>
                    </Card>
                </div>
            </div>

            <ToastContainer />
        </Layout>
    );
}

export default ProductDetail;