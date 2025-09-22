import { BanknoteX, FileUp, ShieldAlert, ShieldCheck, Upload, X } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from "react-toastify";
import { mixGetV1, mixPostV1, mixPutV1 } from 'services/mixin';

interface IdentityVerificationProps {
  userId?: number | null;
  onUpdate?: () => void;
}

const IdentityVerification: React.FC<IdentityVerificationProps> = ({ userId, onUpdate }) => {
  const [showVerification, setShowVerification] = useState(false);
  const [frontPreviewUrl, setFrontPreviewUrl] = useState('');
  const [backPreviewUrl, setBackPreviewUrl] = useState('');
  const [verificationStatus, setVerificationStatus] = useState<'not_verified' | 'verified' | 'rejected'>('not_verified');
  const [selectedCountry, setSelectedCountry] = useState('VN');
  const [selectedDocType, setSelectedDocType] = useState('citizen_card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dragOverFront, setDragOverFront] = useState(false);
  const [dragOverBack, setDragOverBack] = useState(false);
  const [frontBase64, setFrontBase64] = useState<string | null>(null);
  const { t } = useTranslation();

  // Load from localStorage on mount to check if user is verified
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setVerificationStatus(user.verification_status || 'not_verified');
        setFrontPreviewUrl(user.cccd_front_image_url || '');
        setBackPreviewUrl(user.cccd_back_image_url || '');
        setSelectedCountry(user.country || 'VN');
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  // Hàm xử lý khi upload
  const handleFileUpload = async (file: File, isBack: boolean) => {
    try {
      // Lấy dữ liệu user từ localStorage
      const userData = localStorage.getItem('user');
      if (!userData) {
        throw new Error("Không tìm thấy thông tin user trong localStorage");
      }

      const user = JSON.parse(userData);
      const base64String = await fileToBase64(file);

      const payload = isBack
        ? { cccd_back_image: base64String }
        : { cccd_front_image: base64String };

      const res = await mixPutV1(`/api/v1/be/user/${user.id}`, payload);

      if (res.status) {
        // Cập nhật trạng thái upload trong localStorage
        const uploadStatus = JSON.parse(localStorage.getItem('uploadStatus') || '{}');
        if (isBack) {
          uploadStatus.backUploaded = true;
        } else {
          uploadStatus.frontUploaded = true;
        }
        localStorage.setItem('uploadStatus', JSON.stringify(uploadStatus));

        // Cập nhật preview URL
        if (isBack) {
          setBackPreviewUrl(res.data.cccd_back_image_url);
        } else {
          setFrontPreviewUrl(res.data.cccd_front_image_url);
        }

        if (uploadStatus.frontUploaded && uploadStatus.backUploaded) {
          // Lấy lại thông tin user sau khi cả hai hình được upload
          const res2 = await mixGetV1(`/api/v1/be/user/${user.id}`);
          if (res2.status) {
            localStorage.setItem('user', JSON.stringify(res2.data));
            localStorage.removeItem('uploadStatus');
          }
        }
      }
    } catch (err) {
      console.error("Lỗi khi upload file:", err);
    }
  };

  // Simulate API call
  const submitVerification = async () => {
    if (!userId) {
      toast.error('User ID not found');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      const isSuccess = Math.random() > 0.2;
      const newStatus = isSuccess ? 'verified' : 'rejected';

      const userData = localStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);

        const updatedUser = {
          cccd_front_image: frontPreviewUrl,
          cccd_back_image: backPreviewUrl,
          verification_status: newStatus,
          doc_type: selectedDocType,
          doc_country: selectedCountry
        };

        const res = await mixPutV1(`/api/v1/be/user/${user.id}`, updatedUser)

        if (res.status) {
          const res2 = await mixGetV1(`/api/v1/be/user/${user.id}`)

          if (res2.status) {
            localStorage.setItem('user', JSON.stringify(res2.data))
            window.location.reload()
          }
        }
        // localStorage.setItem('user', JSON.stringify(updatedUser));
      }

      setVerificationStatus(newStatus);
      setShowVerification(false);

      if (isSuccess) {
        toast.success('Identity verified successfully!', {
          position: "top-right",
          autoClose: 3000,
        });
      } else {
        toast.error('Verification rejected. Please check your documents and try again.', {
          position: "top-right",
          autoClose: 4000,
        });
      }

      if (onUpdate) onUpdate();

    } catch (error) {
      console.error('Verification failed:', error);
      toast.error('Failed to submit verification. Please try again!', {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // const handleFileUpload = (file: File, isBack = false) => {
  //   if (file.size > 20 * 1024 * 1024) {
  //     toast.error('File too large! Maximum size is 20MB');
  //     return;
  //   }

  //   const previewUrl = URL.createObjectURL(file);
  //   if (isBack) {
  //     setBackPreviewUrl(previewUrl);
  //   } else {
  //     setFrontPreviewUrl(previewUrl);
  //   }
  // };

  const handleDragOver = (e: React.DragEvent, isBack = false) => {
    e.preventDefault();
    if (isBack) {
      setDragOverBack(true);
    } else {
      setDragOverFront(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent, isBack = false) => {
    e.preventDefault();
    if (isBack) {
      setDragOverBack(false);
    } else {
      setDragOverFront(false);
    }
  };

  const handleDrop = (e: React.DragEvent, isBack = false) => {
    e.preventDefault();
    if (isBack) {
      setDragOverBack(false);
    } else {
      setDragOverFront(false);
    }

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileUpload(files[0], isBack);
    }
  };

  const removeImage = (isBack = false) => {
    if (isBack) {
      setBackPreviewUrl('');
    } else {
      setFrontPreviewUrl('');
    }
  };

  const canProceed = frontPreviewUrl && (selectedDocType === 'passport' || backPreviewUrl);

  const UploadArea = ({
    title,
    isBack = false,
    previewUrl,
    dragOver
  }: {
    title: string;
    isBack?: boolean;
    previewUrl: string;
    dragOver: boolean;
  }) => (
    <div className="mb-4">
      <label className="form-label fw-semibold mb-3">{title}</label>

      {previewUrl ? (
        <div className="position-relative">
          <img
            src={previewUrl}
            alt={`${title} Preview`}
            className="img-thumbnail w-100 rounded-3"
            style={{
              height: '260px',
              objectFit: 'cover',
              border: '2px solid #e9ecef'
            }}
          />
          <button
            type="button"
            onClick={() => removeImage(isBack)}
            className="btn btn-sm position-absolute"
            style={{ top: '10px', right: '10px', borderRadius: '50%', width: '32px', height: '32px' }}
          >
            <X size={20} className='text-red-500 hover:text-red-600 hover:!scale-125 transition-all duration-200' />
          </button>
        </div>
      ) : (
        <div
          className={`border-2 border-dashed rounded-3 p-5 text-center cursor-pointer transition-all ${dragOver ? 'border-primary bg-light' : 'border-secondary'
            }`}
          style={{
            minHeight: '260px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: dragOver ? 'rgba(13, 110, 253, 0.05)' : '#f8f9fa',
            cursor: 'pointer'
          }}
          onDragOver={(e) => handleDragOver(e, isBack)}
          onDragLeave={(e) => handleDragLeave(e, isBack)}
          onDrop={(e) => handleDrop(e, isBack)}
          onClick={() => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*,.pdf';
            input.onchange = (e) => {
              const file = (e.target as HTMLInputElement).files?.[0];
              console.log(isBack)
              if (file) handleFileUpload(file, isBack);
            };
            input.click();
          }}
        >
          <Upload size={48} className="text-muted mb-3" />
          <h5 className="mb-2 text-dark">{t('UploadDocument')}</h5>
          <p className="text-muted mb-0">
            {t('danddorclicktoselect')}
          </p>
          <small className="text-muted mt-2">
            {t('supportedfiles')}
          </small>
        </div>
      )}
    </div>
  );

  return (
    <div className="identity-verification-section">
      <h6 className="mt-5">{t('IdentityVerification')}</h6>
      <div className="portlet mt-3 mb-5 pt-0">
        <div className="portlet__body">
          {!showVerification ? (
            <div className="py-1">
              {/* Status Display */}
              {verificationStatus === 'verified' && (
                <div className="alert alert-success flex items-center !justify-start">
                  <ShieldCheck />
                  <div>
                    <strong>{t('IdentityVerifiedSuccess')}</strong>
                    <br />
                    <small>{t('IdentityVerifiedSuccessDesc')}</small>
                  </div>
                </div>
              )}

              {verificationStatus === 'rejected' && (
                <div className="alert alert-danger flex items-center !justify-start">
                  <BanknoteX />
                  <div>
                    <strong>{t('VerificationRejected')}</strong>
                    <br />
                    <small>{t('VerificationRejectedDesc')}</small>
                  </div>
                </div>
              )}

              {verificationStatus === 'not_verified' && (
                <div className="alert alert-warning flex items-center !justify-start">
                  <ShieldAlert />
                  <div>
                    <strong>{t('VerificationNotVerified')}</strong>
                    <br />
                    <small>{t('VerificationNotVerifiedDesc')}</small>
                  </div>
                </div>
              )}

              {/* Current Documents Preview */}
              {(frontPreviewUrl || backPreviewUrl) && (
                <div className="row !my-6">
                  {frontPreviewUrl && (
                    <div className="col-6">
                      <small className="text-muted !text-[0.875rem] !text-black text-primary d-block mb-1">Current Front</small>
                      <img
                        src={frontPreviewUrl}
                        alt="Front Document"
                        className="img-thumbnail w-100"
                        style={{ height: '260px', objectFit: 'cover' }}
                      />
                    </div>
                  )}
                  {backPreviewUrl && (
                    <div className="col-6">
                      <small className="text-muted !text-[0.875rem] !text-black d-block mb-1">Current Back</small>
                      <img
                        src={backPreviewUrl}
                        alt="Back Document"
                        className="img-thumbnail w-100"
                        style={{ height: '260px', objectFit: 'cover' }}
                      />
                    </div>
                  )}
                </div>
              )}

              <div className="text-center flex justify-center mt-4">
                <button
                  type="button"
                  onClick={() => setShowVerification(true)}
                  className="!flex !flex-row !justify-center !items-center gap-2 btn btn-primary"
                >
                  <FileUp />
                  <span>{verificationStatus === 'not_verified' ? t('SubmitDocuments') : t('UpdateDocuments')}</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Upload Form */}
              <div className="row mb-4">
                <div className="col-12 col-md-6 mb-3">
                  <label className="form-label">{t('Country')}</label>
                  <select
                    className="form-select"
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                  >
                    <option value="VN">Vietnam</option>
                    <option value="TH">Thailand</option>
                    <option value="SG">Singapore</option>
                    <option value="US">United States</option>
                    <option value="GB">United Kingdom</option>
                  </select>
                </div>
                <div className="col-12 col-md-6 mb-3">
                  <label className="form-label">{t('DocumentType')}</label>
                  <select
                    className="form-select"
                    value={selectedDocType}
                    onChange={(e) => {
                      setSelectedDocType(e.target.value);
                      if (e.target.value === 'passport') setBackPreviewUrl('');
                    }}
                  >
                    <option value="citizen_card">{t('citizen_card')}</option>
                    <option value="driving_license">{t('driving_license')}</option>
                    <option value="passport">{t('passport')}</option>
                  </select>
                </div>
              </div>

              <div className="row">
                <div className={`${selectedDocType === 'passport' ? 'col-12' : 'col-12 col-md-6'}`}>
                  <UploadArea
                    title={selectedDocType === 'passport' ? t('PassportPhotoPage') : t('fontSide')}
                    isBack={false}
                    previewUrl={frontPreviewUrl}
                    dragOver={dragOverFront}
                  />
                </div>

                {selectedDocType !== 'passport' && (
                  <div className="col-12 col-md-6">
                    <UploadArea
                      title={t('backSide')}
                      isBack={true}
                      previewUrl={backPreviewUrl}
                      dragOver={dragOverBack}
                    />
                  </div>
                )}
              </div>

              <div className="d-flex gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setShowVerification(false)}
                  className="btn btn-secondary"
                  disabled={isSubmitting}
                >
                  {t('Cancel')}
                </button>
                <button
                  type="button"
                  onClick={submitVerification}
                  disabled={!canProceed || isSubmitting}
                  className="btn btn-primary"
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      {t('Processing')}
                    </>
                  ) : (
                    t('SubmitDocuments')
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IdentityVerification;
