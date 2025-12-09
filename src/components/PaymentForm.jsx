import CustomInput from "./CustomInput";


export default function PaymentForm(){
    return (
        <form className="space-y-6">
            <CustomInput
                label="Número do cartão"
                type="text"
                placeholder="0000 0000 0000 0000"
            />

            <CustomInput
                label="Nome do titular"
                type="text"
                placeholder="COMO APARECE NO CARTÃO"
            />

        </form>
    )
}