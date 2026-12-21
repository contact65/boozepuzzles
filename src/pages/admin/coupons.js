import DashboardLayout from '@/components/DashboardLayout';
import { Ellipsis } from '@/components/Icons';
import Head from 'next/head';
import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useUploadCouponsMutation } from '../../../redux/api/admin/CouponsApiSlice';
import { errorToast, loadingToast, successToast } from '@/utls/toasts/toasts';
import AdminRoute from '@/routes/adminRoutes';
import Loader from '@/utls/loader';

const Coupons = () => {
  const [cookie] = useCookies(['user']);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [uploadCoupon, { isLoading, isError, error, isSuccess, reset }] =
    useUploadCouponsMutation();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      errorToast('Please select a file');
      return;
    }

    const confirmation = window.confirm(
      `Are you sure you want to upload ${file.name}?`
    );

    if (confirmation) {
      setUploading(true);

      try {
        await uploadCoupon(
          { token: cookie?.token, file },
          {
            onUploadProgress: (progressEvent) => {
              const progress = Math.round(
                (progressEvent.loaded / progressEvent.total) * 100
              );
              setUploadProgress(progress);
            },
          }
        ).unwrap();

        successToast('File uploaded successfully!');
        setFile(null);
      } catch (error) {
        errorToast('Failed to upload file');
        console.error('Error uploading file:', error);
      } finally {
        setUploading(false);
        setUploadProgress(0);
      }
    }
  };

  if (isLoading) loadingToast('Uploading CSV...');
  if (isSuccess) {
    successToast('CSV Uploaded Successfully!');
    reset();
  }
  if (isError) {
    errorToast(error?.data?.error);
    reset();
  }

  return (
    <AdminRoute>
      <Head>
        <title>Admin Dashboard - Booze Brothers</title>
      </Head>
      <DashboardLayout title='Coupons'>
        {uploading ? (
          <Loader />
        ) : (
          <>
            <div className='d-flex justify-content-start mb-4'>
              <input
                type='file'
                accept='.csv'
                className='header-btn rounded px-4 py-2 border-0'
                onChange={handleFileChange}
              />
              <button
                type='button'
                className='header-btn rounded px-4 py-2 mx-4 border-0'
                onClick={handleUpload}
              >
                Upload CSV
              </button>
            </div>
          </>
        )}
      </DashboardLayout>
    </AdminRoute>
  );
};

export default Coupons;
