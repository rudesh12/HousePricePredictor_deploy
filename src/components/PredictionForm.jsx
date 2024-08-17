import React, { useState } from 'react';

const stateOptions = [
  'TX', 'CT', 'AZ', 'AK', 'ME', 'CO', 'IL', 'MI', 'NC', 'GA', 'WA', 'FL', 'KS', 'UT',
  'DE', 'MN', 'SC', 'WI', 'WY', 'OR', 'ID', 'SD', 'TN', 'IN', 'PA', 'LA', 'WV', 'VA',
  'OH', 'NY', 'NH', 'KY', 'RI', 'AR', 'MS', 'CA', 'VT', 'AL', 'IA', 'NV', 'HI', 'NJ',
  'MD', 'MA', 'DC', 'NE', 'MO', 'ND', 'MT', 'OK', 'NM'
];

const homeTypeOptions = ['SINGLE_FAMILY', 'CONDO', 'TOWNHOUSE', 'MULTI_FAMILY'];
const homeStatusOptions = ['RECENTLY_SOLD', 'PENDING'];
const lotUnitOptions = ['sqft', 'acres'];

const PredictionForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    zipcode: '',
    city: '',
    state: '',
    dateSold: '',
    bathrooms: '',
    bedrooms: '',
    livingArea: '',
    homeType: '',
    homeStatus: '',
    lotArea: '',
    lotUnit: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="prediction-form" onSubmit={handleSubmit}>
      {Object.keys(formData).map((field) => (
        <div key={field} className="form-group">
          <label>{field}</label>
          {field === 'state' ? (
            <select name={field} value={formData[field]} onChange={handleChange}>
              <option value="">Select State</option>
              {stateOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : field === 'homeType' ? (
            <select name={field} value={formData[field]} onChange={handleChange}>
              <option value="">Select Home Type</option>
              {homeTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : field === 'homeStatus' ? (
            <select name={field} value={formData[field]} onChange={handleChange}>
              <option value="">Select Home Status</option>
              {homeStatusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : field === 'lotUnit' ? (
            <select name={field} value={formData[field]} onChange={handleChange}>
              <option value="">Select Lot Unit</option>
              {lotUnitOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              name={field}
              value={formData[field]}
              onChange={handleChange}
            />
          )}
        </div>
      ))}
      <button type="submit">Predict Price</button>
    </form>
  );
};

export default PredictionForm;
