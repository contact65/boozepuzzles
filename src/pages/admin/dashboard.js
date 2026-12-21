import DashboardLayout from '@/components/DashboardLayout';
import Head from 'next/head';
import { useGetDashboardInfoQuery } from '../../../redux/api/admin/DashboardApiSlice';
import { useCookies } from 'react-cookie';
import Loader from '@/utls/loader';
import { errorToast } from '@/utls/toasts/toasts';
import AdminRoute from '@/routes/adminRoutes';
import { useGetAnalyticsDataQuery } from '../../../redux/api/admin/AnalyticsApiSlice';
import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format } from 'date-fns';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
} from 'chart.js';
import 'chartjs-adapter-date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  TimeScale,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [cookie] = useCookies(['user']);
  const { isLoading, data, isError } = useGetDashboardInfoQuery(cookie?.token);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [selectedEventType, setSelectedEventType] = useState('all');

  const formatDateForAPI = (date) => {
    return date.toLocaleDateString('en-CA');
  };

  const {
    data: analyticsData,
    isLoading: isAnalyticsLoading,
    isError: isAnalyticsError,
    error: analyticsError,
  } = useGetAnalyticsDataQuery(
    {
      token: cookie.token,
      startDate: formatDateForAPI(startDate),
      endDate: formatDateForAPI(endDate),
    },
    {
      skip: !cookie.token || !startDate || !endDate,
    }
  );

  if (isLoading || isAnalyticsLoading) return <Loader />;

  if (isError || isAnalyticsError) {
    errorToast('Something went wrong!');
    return <div>Failed to load data. Please try again.</div>;
  }

  const handleStartDateChange = (date) => {
    setStartDate(date);
  };

  const handleEndDateChange = (date) => {
    setEndDate(date);
  };

  const hasData = analyticsData && analyticsData.data.length > 0;

  const prepareChartData = (analyticsData) => {
    const datasets = {};
    analyticsData.forEach((item) => {
      const label = item.offerId ? item.offerId.title : 'Website Visits';
      if (!datasets[label]) {
        datasets[label] = {
          label,
          data: [],
          borderColor: getRandomColor(),
          fill: false,
        };
      }
      item.events.forEach((event) => {
        const eventDate = new Date(event.date).toISOString().slice(0, 10);
        const existingDateIndex = datasets[label].data.findIndex(
          (data) => data.x === eventDate
        );

        if (existingDateIndex !== -1) {
          datasets[label].data[existingDateIndex].y += event.clicks;
        } else {
          datasets[label].data.push({
            x: eventDate,
            y: event.clicks,
          });
        }
      });
    });

    Object.values(datasets).forEach((dataset) => {
      dataset.data.sort((a, b) => new Date(a.x) - new Date(b.x));
    });

    return {
      datasets: Object.values(datasets),
    };
  };

  const getRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const filterEvents = (analyticsData, eventType) => {
    if (eventType === 'all') return analyticsData;

    return analyticsData
      .map((item) => ({
        ...item,
        events: item.events.filter((event) => event.eventType === eventType),
      }))
      .filter((item) => item.events.length > 0);
  };

  const LineGraph = ({ analyticsData }) => {
    const chartData = prepareChartData(
      filterEvents(analyticsData, selectedEventType)
    );

    const options = {
      scales: {
        x: {
          type: 'time',
          time: {
            unit: 'day',
            tooltipFormat: 'MMM d, yyyy',
            parser: 'yyyy-MM-dd',
            displayFormats: {
              day: 'MMM d, yyyy',
            },
          },
          title: {
            display: true,
            text: 'Date',
            color: '#111',
            font: {
              size: 16,
            },
          },
          ticks: {
            color: '#555',
          },
          grid: {
            display: false,
          },
        },
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Clicks/Visits',
            color: '#111',
            font: {
              size: 16,
            },
          },
          ticks: {
            color: '#555',
          },
          grid: {
            color: '#ddd',
          },
        },
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: 'black',
            font: {
              size: 14,
            },
            padding: 20,
          },
        },
        tooltip: {
          bodyFont: {
            size: 14,
          },
          titleFont: {
            size: 16,
          },
          backgroundColor: 'rgba(0,0,0,0.8)',
          bodyColor: 'white',
          borderColor: 'gray',
          borderWidth: 1,
          callbacks: {
            label: function (context) {
              return `${context.dataset.label}: ${context.parsed.y} clicks`;
            },
          },
        },
      },
      responsive: true,
      maintainAspectRatio: false,
    };

    return <Line data={chartData} options={options} />;
  };

  const EventTypeTabs = ({ selectedEventType, onSelect }) => (
    <div className='event-type-tabs'>
      {['all', 'offerClick', 'offerRedeemed', 'websiteVisit'].map((type) => (
        <button
          key={type}
          className={`event-type-tab ${
            selectedEventType === type ? 'active' : ''
          }`}
          onClick={() => onSelect(type)}
        >
          {type.charAt(0).toUpperCase() +
            type.slice(1).replace(/([A-Z])/g, ' $1')}
        </button>
      ))}
    </div>
  );

  return (
    <AdminRoute>
      <Head>
        <title>Admin Dashboard - Booze Brothers</title>
      </Head>
      <DashboardLayout title='Dashboard'>
        <div className='row g-2 g-xl-4'>
          <div className='col-6 col-md-3 col-lg-6 col-xl-3'>
            <div className='card __card'>
              <div className='card-body'>
                <h2 className='card-title text-base'>
                  {data?.data?.totalUsers}
                </h2>
                <h5 className='card-text m-0'>Total Users</h5>
              </div>
            </div>
          </div>
          <div className='col-6 col-md-3 col-lg-6 col-xl-3'>
            <div className='card __card'>
              <div className='card-body'>
                <h2 className='card-title text-base'>
                  {data?.data?.totalAdmin}
                </h2>
                <h5 className='card-text m-0'>Total Admins</h5>
              </div>
            </div>
          </div>
          <div className='col-6 col-md-3 col-lg-6 col-xl-3'>
            <div className='card __card'>
              <div className='card-body'>
                <h2 className='card-title text-base'>
                  {' '}
                  {data?.data?.totalOffers}
                </h2>
                <h5 className='card-text m-0'>Total Offers</h5>
              </div>
            </div>
          </div>
        </div>
        <div className='mt-4'>
          <h3>Analytics</h3>
          <div className='row mb-3'>
            <div className='col'>
              <label htmlFor='start-date' className='form-label mt-4'>
                Start Date
              </label>
              <DatePicker
                id='start-date'
                selected={startDate}
                onChange={handleStartDateChange}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                maxDate={new Date()}
                dateFormat='MMMM d, yyyy'
                className='form-control'
              />
            </div>
            <div className='col'>
              <label htmlFor='end-date' className='form-label mt-4'>
                End Date
              </label>
              <DatePicker
                id='end-date'
                selected={endDate}
                onChange={handleEndDateChange}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                minDate={startDate}
                maxDate={new Date()}
                dateFormat='MMMM d, yyyy'
                className='form-control'
              />
            </div>
          </div>
          <div className='mt-4'>
            {hasData ? (
              <>
                <div className='table-wrapper p-4'>
                  <div className='table-responsive'>
                    <table
                      className='table __table'
                      style={{ minWidth: '740px' }}
                    >
                      <thead>
                        <tr>
                          <th>Type</th>
                          <th>Event</th>
                          <th>Offer Title</th>
                          <th>Date</th>
                          <th>Clicks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {hasData &&
                          analyticsData.data.map((item) =>
                            item.events.map((event, eventIndex) => (
                              <tr key={`${item._id}-${event._id}`}>
                                <td>
                                  {item.type.charAt(0).toUpperCase() +
                                    item.type.slice(1)}
                                </td>
                                <td>
                                  {event.eventType
                                    .replace(/([a-z])([A-Z])/g, '$1 $2')
                                    .replace(/^./, (str) => str.toUpperCase())}
                                </td>
                                <td>
                                  {item.offerId ? item.offerId.title : '-'}
                                </td>
                                <td>
                                  {format(
                                    new Date(event.date),
                                    'MMMM dd, yyyy'
                                  )}
                                </td>
                                <td>{event.clicks}</td>
                              </tr>
                            ))
                          )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ) : (
              <div className='empty-data-message'>
                No analytics data available for the selected date range.
              </div>
            )}
          </div>
          <div className='mt-4'>
            {hasData ? (
              <>
                <EventTypeTabs
                  selectedEventType={selectedEventType}
                  onSelect={setSelectedEventType}
                />
                <div className='table-wrapper chart-container'>
                  <LineGraph analyticsData={analyticsData.data} />
                </div>
              </>
            ) : (
              <div>No sufficient data to display the graph.</div>
            )}
          </div>
        </div>
      </DashboardLayout>
    </AdminRoute>
  );
};

export default Dashboard;

{
  /*  <div className="col-6 col-md-3 col-lg-6 col-xl-3">
            <div className="card __card">
              <div className="card-body">
                <h2 className="card-title text-base">12</h2>
                <h5 className="card-text m-0">Total Offer Used</h5>
              </div>
            </div>
          </div> */
}
{
  /* <div className="pt-1"></div>
					<div className="row">
						<div className="col-md-6">
							<AreaChart />
						</div>
						<div className="col-md-6">
							<PolarAreaChart />
						</div>
					</div> */
}
