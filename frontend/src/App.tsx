import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LayOut from './layouts/Layout'
import Register from './pages/Register'
import SignIn from './pages/SignIn'
import ProtectRoute from './admin/components/ProtectRoute'
import AdminDashboard from './admin/pages/AdminDashboard'
import { useEffect, useState } from 'react'
import Loader from './common/Loader'
import LayOutAdmin from './admin/layout/LayOutAdmin'
import AddHotel from './admin/pages/AddHotel'
import EditHotel from './admin/pages/EditHotel'
import ListHotels from './admin/pages/ListHotels'
import Hotels from './pages/Hotels'
import { Detail } from './pages/Detail'
import { useAppContext } from './contexts/AppContext'
import Booking from './pages/Booking'
import ListUsers from './admin/pages/ListUsers'
import HomePage from './pages/HomePage'
import About from './pages/About'
import Contact from './pages/Contact'
import History from './pages/History'
import ListBookings from './admin/pages/ListBookings'
import AddCategory from './admin/pages/AddCategory'
import ListCategories from './admin/pages/ListCategories'
import ListHotelComment from './admin/pages/ListHotelComment'
import WeeklyStatistics from './admin/pages/Statistics/WeeklyStatistics'
import MonthlyStatistics from './admin/pages/Statistics/MonthlyStatistics'
import YearlyStatistics from './admin/pages/Statistics/YearlyStatistics'
import LayOutEmployee from './admin/layout/LayOutEmployee'
import EmployeeDashboard from './admin/pages/EmployeeDashboard'
import ListHotelsEmployee from './admin/pages/ListHotelsEmployee'
import ListUsersEmployee from './admin/pages/ListUsersEmPloyee'
import ListBookingsEmployee from './admin/pages/ListBookingsEmployee'
import LayOutEmployees from './admin/layout/LayOutEmployees'

function App() {
  const [loading, setLoading] = useState<boolean>(true);
  const { isLogged } = useAppContext();

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }, [])
  return loading ? (
    <Loader />
  ) : (
    <BrowserRouter>
      <Routes>
        {/*  */}
        <Route path='/'
          element={
            <LayOut>
              <HomePage />
            </LayOut>
          }
        />
        <Route path='/register'
          element={
            <LayOut>
              <Register />
            </LayOut>
          }
        />
        <Route path='/sign-in'
          element={
            <LayOut>
              <SignIn />
            </LayOut>
          }
        />
        <Route path='/hotels'
          element={
            <LayOut>
              <Hotels />
            </LayOut>
          }
        />
        <Route path='/detail/:hotelId'
          element={
            <LayOut>
              <Detail />
            </LayOut>
          }
        />
        <Route path='/about'
          element={
            <LayOut>
              <About />
            </LayOut>
          }
        />
        <Route path='/contact'
          element={
            <LayOut>
              <Contact />
            </LayOut>
          }
        />
        {isLogged && <>
          {/* users */}
          <Route path='/hotels/:hotelId/booking'
            element={
              <LayOut>
                <Booking />
              </LayOut>
            }
          />
          <Route path='/history'
            element={
              <LayOut>
                <History />
              </LayOut>
            }
          />
          {/* // */}
          <Route element={<ProtectRoute allowedRoles={["employee"]} />}>
            <Route path='/employee' element={
              <LayOutEmployee>
                <EmployeeDashboard />
              </LayOutEmployee>
            } />
            <Route path='/employee-list-hotels' element={
              <LayOutEmployee>
                <ListHotelsEmployee />
              </LayOutEmployee>
            } />
            <Route path='/employee-list-users' element={
              <LayOutEmployee>
                <ListUsersEmployee />
              </LayOutEmployee>
            } />
            <Route path='/employee-list-bookings' element={
              <LayOutEmployee>
                <ListBookingsEmployee />
              </LayOutEmployee>
            } />
            <Route path='/employee-checkin' element={
              <LayOutEmployee>
                  <LayOutEmployees />
              </LayOutEmployee>
            } />
          </Route>
          {/* admin */}
          <Route element={<ProtectRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={
              <LayOutAdmin>
                <AdminDashboard />
              </LayOutAdmin>
            } />
            <Route path='/add-hotel' element={
              <LayOutAdmin>
                <AddHotel />
              </LayOutAdmin>
            } />

            <Route path='/add-category' element={
              <LayOutAdmin>
                <AddCategory />
              </LayOutAdmin>
            } />
            <Route path='/list-categories' element={
              <LayOutAdmin>
                <ListCategories />
              </LayOutAdmin>
            } />
            <Route path='/edit-hotel/:hotelId' element={
              <LayOutAdmin>
                <EditHotel />
              </LayOutAdmin>
            } />
            <Route path='/list-hotels' element={
              <LayOutAdmin>
                <ListHotels />
              </LayOutAdmin>
            } />
            <Route path='/list-users' element={
              <LayOutAdmin>
                <ListUsers />
              </LayOutAdmin>
            } />
            <Route path='/list-bookings' element={
              <LayOutAdmin>
                <ListBookings />
              </LayOutAdmin>
            } />
            <Route path='/list-comments' element={
              <LayOutAdmin>
                <ListHotelComment />
              </LayOutAdmin>
            } />
            <Route path='/weekly-statistics' element={
              <LayOutAdmin>
                <WeeklyStatistics />
              </LayOutAdmin>
            } />
            <Route path='/monthly-statistics' element={
              <LayOutAdmin>
                <MonthlyStatistics />
              </LayOutAdmin>
            } />
            <Route path='/yearly-statistics' element={
              <LayOutAdmin>
                <YearlyStatistics />
              </LayOutAdmin>
            } />
          </Route >
        </>}


        <Route path='*' element={<Navigate to='/' />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
