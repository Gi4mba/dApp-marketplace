import WalletConnection from '../components/WalletConnection'
import { useNavigate } from 'react-router-dom'

export default function Home() {
    const navigate = useNavigate()
    return (
        <div>
            <WalletConnection />
            <button onClick={() => navigate('/products')}>Il nostro catalogo</button>
        </div>

    )
}