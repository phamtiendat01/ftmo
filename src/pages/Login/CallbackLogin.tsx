import { useEffect } from "react";
import { mixPostV1 } from "services/mixin"

const CallbackLogin = () => {

  const handleCallback = async() => {
    const params = new URLSearchParams(new URL(window.location.href).search);
    const code = params.get("code");

    const res = await mixPostV1('/api/v1/google/callback', {
      code: code
    })

    if (res.status) {
      localStorage.setItem('token', res.data.access_token)
      window.location.href = res.data.auth_url;
    }
  }

  useEffect(() => {
    handleCallback()
  }, [])

  return(
    <h1>Loading</h1>
  )
}

export default CallbackLogin