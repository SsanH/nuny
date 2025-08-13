import React, { useState, useRef, useEffect } from 'react';
import { Label, User } from './Dashboard';

interface ComposeModalProps {
  show: boolean;
  onHide: () => void;
  onSend: (mailData: {
    toUserId: string;
    subject: string;
    body: string;
    labels: string[];
  }) => Promise<boolean>;
  labels: Label[];
  users: User[];
}

const ComposeModal: React.FC<ComposeModalProps> = ({
  show,
  onHide,
  onSend,
  labels,
  users
}) => {
  const [formData, setFormData] = useState({
    toUserId: '',
    toEmail: '',
    subject: '',
    body: '',
    labels: [] as string[]
  });
  const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});
  const [sending, setSending] = useState(false);
  const [showLabelDropdown, setShowLabelDropdown] = useState(false);
  
  const toEmailRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (show && toEmailRef.current) {
      setTimeout(() => toEmailRef.current?.focus(), 100);
    }
  }, [show]);

  useEffect(() => {
    // Handle clicks outside modal
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        if (showLabelDropdown) {
          setShowLabelDropdown(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showLabelDropdown]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: '' }));
    }

    // Find user by email when typing in toEmail field
    if (name === 'toEmail') {
      const user = users.find(u => u.email.toLowerCase() === value.toLowerCase());
      if (user) {
        setFormData(prev => ({ ...prev, toUserId: user.id }));
      } else {
        setFormData(prev => ({ ...prev, toUserId: '' }));
      }
    }
  };

  const handleLabelToggle = (labelName: string) => {
    setFormData(prev => ({
      ...prev,
      labels: prev.labels.includes(labelName)
        ? prev.labels.filter(l => l !== labelName)
        : [...prev.labels, labelName]
    }));
  };

  const validateForm = (): boolean => {
    const errors: {[key: string]: string} = {};

    if (!formData.toEmail.trim()) {
      errors.toEmail = 'Recipient email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.toEmail)) {
      errors.toEmail = 'Please enter a valid email address';
    } else if (!formData.toUserId) {
      errors.toEmail = 'Recipient not found in the system';
    }

    if (!formData.subject.trim()) {
      errors.subject = 'Subject is required';
    }

    if (!formData.body.trim()) {
      errors.body = 'Message body is required';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setSending(true);
    try {
      const success = await onSend({
        toUserId: formData.toUserId,
        subject: formData.subject,
        body: formData.body,
        labels: formData.labels
      });

      if (success) {
        // Reset form
        setFormData({
          toUserId: '',
          toEmail: '',
          subject: '',
          body: '',
          labels: []
        });
        setValidationErrors({});
        onHide();
      }
    } catch (error) {
      console.error('Error sending mail:', error);
    } finally {
      setSending(false);
    }
  };

  const handleClose = () => {
    if (!sending) {
      // Reset form
      setFormData({
        toUserId: '',
        toEmail: '',
        subject: '',
        body: '',
        labels: []
      });
      setValidationErrors({});
      onHide();
    }
  };

  if (!show) return null;

  return (
    <div className="modal show d-block compose-modal" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content" ref={modalRef}>
          <div className="modal-header">
            <h5 className="modal-title">
              <i className="bi bi-pencil-square me-2"></i>
              New Message
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={handleClose}
              disabled={sending}
            ></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {/* To Field */}
              <div className="mb-3">
                <label htmlFor="toEmail" className="form-label">To</label>
                <input
                  ref={toEmailRef}
                  type="email"
                  className={`form-control ${validationErrors.toEmail ? 'is-invalid' : ''}`}
                  id="toEmail"
                  name="toEmail"
                  placeholder="recipient@example.com"
                  value={formData.toEmail}
                  onChange={handleInputChange}
                  disabled={sending}
                />
                {validationErrors.toEmail && (
                  <div className="invalid-feedback">
                    {validationErrors.toEmail}
                  </div>
                )}
                {formData.toEmail && formData.toUserId && (
                  <div className="form-text text-success">
                    <i className="bi bi-check-circle me-1"></i>
                    User found
                  </div>
                )}
              </div>

              {/* Subject Field */}
              <div className="mb-3">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  type="text"
                  className={`form-control ${validationErrors.subject ? 'is-invalid' : ''}`}
                  id="subject"
                  name="subject"
                  placeholder="Email subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  disabled={sending}
                />
                {validationErrors.subject && (
                  <div className="invalid-feedback">
                    {validationErrors.subject}
                  </div>
                )}
              </div>

              {/* Labels */}
              {labels.length > 0 && (
                <div className="mb-3">
                  <label className="form-label">Labels (optional)</label>
                  <div className="dropdown">
                    <button
                      type="button"
                      className="btn btn-outline-secondary dropdown-toggle w-100 text-start"
                      onClick={() => setShowLabelDropdown(!showLabelDropdown)}
                      disabled={sending}
                    >
                      {formData.labels.length === 0 
                        ? 'Select labels...' 
                        : `${formData.labels.length} label(s) selected`
                      }
                    </button>
                    
                    {showLabelDropdown && (
                      <div className="dropdown-menu show w-100">
                        {labels.map((label) => (
                          <div key={label.id} className="dropdown-item">
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id={`label-${label.id}`}
                                checked={formData.labels.includes(label.name)}
                                onChange={() => handleLabelToggle(label.name)}
                              />
                              <label className="form-check-label d-flex align-items-center" htmlFor={`label-${label.id}`}>
                                <div
                                  className="rounded-circle me-2"
                                  style={{
                                    width: '12px',
                                    height: '12px',
                                    backgroundColor: label.color
                                  }}
                                ></div>
                                {label.name}
                              </label>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {formData.labels.length > 0 && (
                    <div className="mt-2">
                      {formData.labels.map((labelName, index) => (
                        <span
                          key={index}
                          className="badge bg-secondary me-1 mb-1"
                        >
                          {labelName}
                          <button
                            type="button"
                            className="btn-close btn-close-white ms-2"
                            style={{ fontSize: '0.7em' }}
                            onClick={() => handleLabelToggle(labelName)}
                          ></button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Body Field */}
              <div className="mb-3">
                <label htmlFor="body" className="form-label">Message</label>
                <textarea
                  className={`form-control ${validationErrors.body ? 'is-invalid' : ''}`}
                  id="body"
                  name="body"
                  rows={8}
                  placeholder="Write your message here..."
                  value={formData.body}
                  onChange={handleInputChange}
                  disabled={sending}
                ></textarea>
                {validationErrors.body && (
                  <div className="invalid-feedback">
                    {validationErrors.body}
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleClose}
                disabled={sending}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={sending}
              >
                {sending ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    <i className="bi bi-send me-2"></i>
                    Send
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ComposeModal;