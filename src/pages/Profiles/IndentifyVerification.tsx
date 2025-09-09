import { BanknoteX, FileUp, ShieldAlert, ShieldCheck } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { toast } from "react-toastify";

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

  // Load from localStorage on mount to check if user is verified
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setVerificationStatus(user.verification_status || 'not_verified');
        setFrontPreviewUrl(user.cccd_front_image || '');
        setBackPreviewUrl(user.cccd_back_image || '');
        setSelectedCountry(user.country || 'VN');
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);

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
          ...user,
          cccd_front_image: frontPreviewUrl,
          cccd_back_image: backPreviewUrl,
          verification_status: newStatus,
          doc_type: selectedDocType,
          doc_country: selectedCountry
        };
        localStorage.setItem('user', JSON.stringify(updatedUser));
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

  const handleFileUpload = (file: File, isBack = false) => {
    if (file.size > 20 * 1024 * 1024) {
      toast.error('File too large! Maximum size is 20MB');
      return;
    }
    
    const previewUrl = URL.createObjectURL(file);
    if (isBack) {
      setBackPreviewUrl(previewUrl);
    } else {
      setFrontPreviewUrl(previewUrl);
    }
  };

  const canProceed = frontPreviewUrl && (selectedDocType === 'passport' || backPreviewUrl);

  return (
    <div className="identity-verification-section">
      <h6 className="mt-5">Identity Verification</h6>
      <div className="portlet mt-3 mb-5 pt-0">
        <div className="portlet__body">
          {!showVerification ? (
            <div className="py-1">
              {/* Status Display */}
              {verificationStatus === 'verified' && (
                <div className="alert alert-success flex items-center !justify-start">
                  <ShieldCheck />
                  <div>
                    <strong>Identity Verified</strong>
                    <br />
                    <small>Your identity has been successfully verified</small>
                  </div>
                </div>
              )}

              {verificationStatus === 'rejected' && (
                <div className="alert alert-danger flex items-center !justify-start">
                  <BanknoteX />
                  <div>
                    <strong>Verification Rejected</strong>
                    <br />
                    <small>Please resubmit your documents with correct information</small>
                  </div>
                </div>
              )}

              {verificationStatus === 'not_verified' && (
                <div className="alert alert-warning flex items-center !justify-start">
                  <ShieldAlert />
                  <div>
                    <strong>Not Verified</strong>
                    <br />
                    <small>Submit your identity documents to verify your account</small>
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
                  <span>{verificationStatus === 'not_verified' ? 'Submit Documents' : 'Update Documents'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Upload Form */}
              <div className="row mb-4">
                <div className="col-12 col-md-6 mb-3">
                  <label className="form-label">Country</label>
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
                  <label className="form-label">Document Type</label>
                  <select 
                    className="form-select"
                    value={selectedDocType}
                    onChange={(e) => {
                      setSelectedDocType(e.target.value);
                      if (e.target.value === 'passport') setBackPreviewUrl('');
                    }}
                  >
                    <option value="citizen_card">National ID Card</option>
                    <option value="driving_license">Driving License</option>
                    <option value="passport">Passport</option>
                  </select>
                </div>
              </div>

              <div className="row">
                <div className={`${selectedDocType === 'passport' ? 'col-12' : 'col-12 col-md-6'} mb-3`}>
                  <label className="form-label">
                    {selectedDocType === 'passport' ? 'Passport Photo Page' : 'Front Side'}
                  </label>
                  <input
                    type="file"
                    className="form-control mb-2"
                    accept="image/*,.pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(file, false);
                    }}
                  />
                  {frontPreviewUrl && (
                    <img 
                      src={frontPreviewUrl} 
                      alt="Front Preview" 
                      className="img-thumbnail w-100"
                      style={{ height: '240px', objectFit: 'cover' }}
                    />
                  )}
                </div>

                {selectedDocType !== 'passport' && (
                  <div className="col-12 col-md-6 mb-3">
                    <label className="form-label">Back Side</label>
                    <input
                      type="file"
                      className="form-control mb-2"
                      accept="image/*,.pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(file, true);
                      }}
                    />
                    {backPreviewUrl && (
                      <img 
                        src={backPreviewUrl} 
                        alt="Back Preview" 
                        className="img-thumbnail w-100"
                        style={{ height: '240px', objectFit: 'cover' }}
                      />
                    )}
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
                  Cancel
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
                      Processing...
                    </>
                  ) : (
                    'Submit Documents'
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
