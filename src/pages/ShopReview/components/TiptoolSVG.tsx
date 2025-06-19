import { Tooltip } from 'antd';
import type { ReactNode } from 'react';

interface TiptoolSVGProps {
  prompt: ReactNode
  colorFill?: string
}

const TiptoolSVG = (props: TiptoolSVGProps) => {

  const {prompt, colorFill} = props

  return(
    <Tooltip
      color="#ffffff"
      key="rgb(135, 135, 135)"
      title={
        <div style={{ whiteSpace: 'pre-line', color: '#333' }}>
          {typeof prompt === 'string' ? prompt : prompt}
        </div>
      }
      style={{ color: 'black' }}
    >
      <svg
        style={{ color: colorFill ? colorFill : 'rgb(135, 135, 135)', width: '14px', height: '14px' }}
        viewBox="0 0 1024 1024"
        focusable="false"
        data-icon="question-mark"
        width="1em"
        height="1em"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M512 64a448 448 0 110 896 448 448 0 010-896zm0 64a384 384 0 100 768 384 384 0 000-768zm-.77 527.23a48 48 0 110 96 48 48 0 010-96zm8.26-360.51c118.59 0 170.11 121.6 116.86 199.49-11.13 16.25-24.13 27.07-43 37.95l-9.99 5.38-10.05 5.12c-25.28 13.05-29.7 17.92-29.7 34.68a32 32 0 11-64 0c0-43.52 17.35-65.53 55.37-86.72l26.1-13.76c11.2-6.4 17.67-11.84 22.4-18.75 25.86-37.82-.18-99.39-64-99.39-44.8 0-82.49 26.11-87.03 60.67l-.45 7.04-.51 5.76a32 32 0 01-63.49-5.76c0-78.08 71.8-131.71 151.49-131.71z"></path>
      </svg>
    </Tooltip>
  )
}

export default TiptoolSVG