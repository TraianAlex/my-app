import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import firebase from '../firebase/firebase';
import { useFormValidation } from './useFormValidation';
import { validateAuth } from './validateAuth';
import { postWithCredentials } from '../hooks/data/postWithCredentials';

const validateSignUp = (values: { email: string; password: string; fullName?: string }) => {
  const errors = validateAuth(values);
  if (!values.fullName || !values.fullName.trim()) {
    errors.fullName = 'Required full name';
  }
  return errors;
};

export const SignUpPage = () => {
  const [signUpError, setSignUpError] = useState('');
  const navigate = useNavigate();

  const register = async () => {
    try {
      setSignUpError('');
      await firebase
        .auth()
        .createUserWithEmailAndPassword(values.email, values.password);
      const response = await postWithCredentials('/members-only/users', {
        fullName: values.fullName.trim(),
      });
      if (!response?.ok) {
        const body = await response?.json().catch(() => ({}));
        throw new Error(body.message || 'Could not save your profile');
      }
      navigate('/members-only');
    } catch (e) {
      setSignUpError(e.message);
    }
  };

  const {
    handleSubmit,
    handleChange,
    handleBlur,
    values,
    errors,
    isSubmitting,
  } = useFormValidation(
    { fullName: '', email: '', password: '' },
    validateSignUp,
    register,
  );

  return (
    <div className="members-only mt-5 pt-5" style={{ minHeight: '80vh' }}>
      <div className="justify-content-center m-auto w-50">
        <h3 className="my-5">Sign up</h3>
        {signUpError ? (
          <p className="bg-danger p-1 rounded-lg">{signUpError}</p>
        ) : null}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            value={values.fullName}
            placeholder="Full name"
            className="w-100 mb-2"
            style={{
              border: !!errors.fullName && '2px solid red',
              borderRadius: !!errors.fullName && '4px',
            }}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.fullName && (
            <p className="bg-danger p-1 rounded-lg">{errors.fullName}</p>
          )}
          <input
            type="text"
            name="email"
            value={values.email}
            placeholder="Email address"
            className="w-100 mb-2"
            style={{
              border: !!errors.email && '2px solid red',
              borderRadius: !!errors.email && '4px',
            }}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.email && (
            <p className="bg-danger p-1 rounded-lg">{errors.email}</p>
          )}
          <input
            type="password"
            name="password"
            value={values.password}
            placeholder="Password"
            className="w-100 mb-2"
            style={{
              border: !!errors.password && '2px solid red',
              borderRadius: !!errors.password && '4px',
            }}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.password && (
            <p className="bg-danger p-1 rounded-lg">{errors.password}</p>
          )}
          <button type="submit" className="w-100" disabled={isSubmitting}>
            Sign Up
          </button>
        </form>
        <p className="mt-3">
          Already have an account? <Link to="/sign-in">Sign in</Link>
        </p>
      </div>
    </div>
  );
};
