import Layout from 'Layout'
import './style.scss'
import { mixGetV1 } from 'services/mixin';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

const DetailStar = () => {
  const { slug, id } = useParams<{ slug: string; id: string }>();
  const [data, setData] = useState<{ title: string; content: string }>({ title: "", content: "" })

  const getData = async () => {
    try {
      const res = await mixGetV1(
        `/api/v1/be/numerology_indices?key=${slug}&number=${id}&locale=en&page=1&limit=1`
      )

      if (res.status) {
        const userData = localStorage.getItem('user');

        if (userData) {
          const user = JSON.parse(userData);

          const handledTitle = user.language === 'en' ? JSON.parse(res.data.items[0].title).en : JSON.parse(res.data.items[0].title).vi
          const handledContent = user.language === 'en' ? JSON.parse(res.data.items[0].description).en : JSON.parse(res.data.items[0].description).vi

          setData({
            title: handledTitle,
            content: handledContent
          })
        }
      }
    } catch (err) {
      console.error("Lỗi khi lấy dữ liệu:", err)
    }
  }

  useEffect(() => {
    getData()
  }, [slug, id])

  return (
    <Layout>
      <div className="back-btn" onClick={() => window.history.back()}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
        <span>Back</span>
      </div>
      {data.title && <div className="content">
        <h3>{data.title}</h3>
        <div className='content-full-box' dangerouslySetInnerHTML={{ __html: data.content }} />
      </div>}
      {!data.title && <p>Updating information ...</p>}
    </Layout>
  )
}

export default DetailStar