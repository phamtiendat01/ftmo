import { Card } from 'antd';
import Layout from 'Layout'
import './styles.scss'
import { useParams } from "react-router-dom";
import { mixGetV1, mixPostV1 } from 'services/mixin';
import { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js"


function ProductDetail() {

    const { id } = useParams<{ id: string }>();
    const [userId, setUserId] = useState<number>()
    const [detailData, setDetailData] = useState<any>()
    const [desc, setDesc] = useState<any>()

    const getData = async () => {
        const res = await mixGetV1(`/api/v1/be/products/${id}`)

        if (res.status) {
            setDetailData(res.data)
            const getDesc = res.data.description ? JSON.parse(res.data.description) : ''
            setDesc(getDesc)
        }
    }

    const initialOptions = {
        "clientId": "AdphNSOOqYVzVBFbvGgWqPm0z5296JAchw5hl9AiPguR-mGjsqIzxpI699FNbb_g6gWTUHJUMtJCOCVs",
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
                toast.success('Purched product successful', {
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
                toast.error('Purched failed', {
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
            toast.error('Failed load data locale', {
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
                    {desc?.map((item2: any) => (
                        <div className='section-body'>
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
                                <span className="price-old overlay">$29.99</span>{" "}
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
                                        // const response = await fetch("/api/v1/be/orders/paypal/create", {
                                        //     method: "POST",
                                        //     headers: {
                                        //         "Content-Type": "application/json",
                                        //     },
                                        //     // use the "body" param to optionally pass additional order information
                                        //     // like product ids and quantities
                                        //     body: JSON.stringify({
                                        //         cart: [
                                        //             {
                                        //                 user_id: userId,
                                        //                 product_id: id,
                                        //                 return_url: "https://example.com/success",
                                        //                 cancel_url: "https://example.com/cancel",
                                        //                 quantity: 1
                                        //             },
                                        //         ],
                                        //     }),
                                        // });

                                        const res = await mixPostV1('/api/v1/be/orders/paypal/create', {
                                            user_id: userId,
                                            product_id: id,
                                            return_url: "https://example.com/success",
                                            cancel_url: "https://example.com/cancel",
                                            quantity: 1
                                        })

                                        const orderData = await res.json();

                                        if (orderData.status) {
                                            return orderData.id;
                                        } else {
                                            const errorDetail = orderData?.details?.[0];
                                            const errorMessage = errorDetail
                                                ? `${errorDetail.issue} ${errorDetail.description} (${orderData.debug_id})`
                                                : JSON.stringify(orderData);

                                            throw new Error(errorMessage);
                                        }
                                    } catch (error) {
                                        console.error(error);
                                        setMessage(
                                            `Could not initiate PayPal Checkout...${error}`
                                        );
                                    }
                                }}
                                onApprove={async (data: any, actions: any) => {
                                    try {
                                        const response = await fetch(
                                            `/api/orders/${data.orderID}/capture`,
                                            {
                                                method: "POST",
                                                headers: {
                                                    "Content-Type": "application/json",
                                                },
                                            }
                                        );

                                        const orderData = await response.json();
                                        // Three cases to handle:
                                        //   (1) Recoverable INSTRUMENT_DECLINED -> call actions.restart()
                                        //   (2) Other non-recoverable errors -> Show a failure message
                                        //   (3) Successful transaction -> Show confirmation or thank you message

                                        const errorDetail = orderData?.details?.[0];

                                        if (errorDetail?.issue === "INSTRUMENT_DECLINED") {
                                            // (1) Recoverable INSTRUMENT_DECLINED -> call actions.restart()
                                            // recoverable state, per https://developer.paypal.com/docs/checkout/standard/customize/handle-funding-failures/
                                            return actions.restart();
                                        } else if (errorDetail) {
                                            // (2) Other non-recoverable errors -> Show a failure message
                                            throw new Error(
                                                `${errorDetail.description} (${orderData.debug_id})`
                                            );
                                        } else {
                                            // (3) Successful transaction -> Show confirmation or thank you message
                                            // Or go to another URL:  actions.redirect('thank_you.html');
                                            const transaction =
                                                orderData.purchase_units[0].payments
                                                    .captures[0];
                                            setMessage(
                                                `Transaction ${transaction.status}: ${transaction.id}. See console for all available details`
                                            );
                                            console.log(
                                                "Capture result",
                                                orderData,
                                                JSON.stringify(orderData, null, 2)
                                            );
                                        }
                                    } catch (error) {
                                        console.error(error);
                                        setMessage(
                                            `Sorry, your transaction could not be processed...${error}`
                                        );
                                    }
                                }}
                            />
                        </PayPalScriptProvider>
                        <div className='text'>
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
                            <span>Order now and you’ll have your complete 36-page Personality Decoder sent to you within seconds. We know you’ll get tremendous value from this detailed analysis but, if for any reason you decide that you're not 100% satisfied with your report, just send us an email at support@numerologist.com within <strong>365 days of your date of purchase</strong> - and we'll refund you, no questions asked.</span>
                        </div>
                    </Card>
                </div>
            </div>

            <ToastContainer />
        </Layout>
    );
}

export default ProductDetail;