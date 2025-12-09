import { useConnection, useConnect, useConnectors } from "wagmi"
import { disconnect } from "wagmi/actions";
import { config } from "../lib/wagmi"
import { useFormattedBalance } from "../utils/useFormattedBalance";

export default function Connect() {

    const connect = useConnect()
    const connectors = useConnectors()
    const { isConnected, address } = useConnection({ config })
    const { balance, symbol, isBalanceLoading, isBalanceError } = useFormattedBalance(address, isConnected, 4);

    return (
        <div>
            <h1>Connetti il tuo Wallet:</h1>
            {!isConnected ? (
                <div>
                    {connectors.map((c) => (
                        <button key={c.uid}
                            onClick={() => connect.mutate({ connector: c })}
                            disabled={connect.isPending}
                        >
                            {c.name}
                            {connect.isPending && 'Connessione in corso...'}
                        </button>
                    ))}
                </div>
            ) : (
                <div>
                    <p>Wallet connesso: {address}</p>
                    <p><strong>Saldo: </strong> {
                        isBalanceLoading ? 'Caricamento...' : isBalanceError
                            ? 'Non è stato possibile caricare il saldo' : balance} {symbol}
                    </p>
                    <button
                        onClick={() => {
                            if (isConnected) disconnect(config)
                        }}
                    >Disconnetti</button>
                </div>
            )}
        </div>
    )
}