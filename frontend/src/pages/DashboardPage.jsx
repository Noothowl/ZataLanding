import {useAuth} from '../context/AuthContext';
import { ManagerDashboard } from '../components/managerDashboard';
import { AdminDashboard } from '../components/adminDashboard';
import { ROLES } from '../utils/roles';
const DashboardPage = () =>{
    const {user, logout} = useAuth();

    return (
        <div className='pt-14 h-screen min-h-screen bg-gray-100'>
            {user?.role === ROLES.ADMIN ? (
                <AdminDashboard/>
            ) : user?.role === ROLES.MANAGER ? (
                <ManagerDashboard/> 
            ) : (
                <div className='flex justify-center items-center h-[60vh]'>
                    <div className='text-center text-gray-500 bg-white p-6 rounded-lg shadow-sm border'>
                    <span className='text-4xl block mb-2'>🔒</span>
                        <h2 className='text-xl font-semibold text-gray-700'>Acceso Restringido</h2>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DashboardPage;