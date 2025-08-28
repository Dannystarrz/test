"use client"
import { useForm } from 'react-hook-form';
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from '../schema';

export default function Form() {


    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });



    const onSubmit = async (data) => {
        try {
            const res = await fetch("/api/form", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data), // send form values
            });

            if (!res.ok) throw new Error("Failed to submit");

            const result = await res.json();
            console.log("Server response:", result);
            alert("Form submitted successfully!");
        } catch (error) {
            console.error(error);
            alert("Something went wrong!");
        }
    };

    return (
        <form className="flex flex-col text-left gap-4 rounded-lg bg-white border-1 border-[#E0E0E0] p-6 shadow-md"
            onSubmit={handleSubmit(onSubmit)}
        >

            <div className="w-full flex flex-col gap-1">
                <h2 className="text-black text-lg text-center font-semibold rounded-md">
                    ANGLICAN COMMUNION BRIGADES
                </h2>
                <h3 className="text-black text-md text-center font-medium rounded-md">
                    PARTICIPATION REGISTRATION FORM
                </h3>
            </div>
            <div>
                <label htmlFor="nameOfDiocesanChaplain" className="block font-medium text-gray-800 mb-1 mt-10">
                    NAME OF DIOCESAN CHAPLAIN<span className="text-red-500">*</span>
                </label>
                <select
                    id="nameOfDiocesanChaplain"
                    {...register("nameOfDiocesanChaplain")}
                    className={`w-full border p-2 rounded-md ${errors.nameOfDiocesanChaplain ? "border-red-500" : "border-gray-300"
                        }`}
                >
                    <option value="">-- Select Chaplain --</option>
                    <option value="fr_john">Fr. John</option>
                    <option value="fr_paul">Fr. Paul</option>
                    <option value="fr_michael">Fr. Michael</option>
                    <option value="fr_matthew">Fr. Matthew</option>
                </select>
                {errors.nameOfDiocesanChaplain && (
                    <p className="text-red-600 text-sm mt-1">
                        ❗{errors.nameOfDiocesanChaplain.message}
                    </p>
                )}
            </div>



            <div>
                <label htmlFor="nameOfDiocesanCoordinator" className="block font-medium text-gray-800 mb-1">
                    NAME OF DIOCESAN COORDINATOR <span className="text-red-500">*</span>
                </label>
                <input
                    id="nameOfDiocesanCoordinator"
                    type="text"
                    {...register("nameOfDiocesanCoordinator")}
                    placeholder="Enter the name of Cordinator"
                    className={`w-full border p-2 rounded-md ${errors.nameOfDiocesanCoordinator ? "border-red-500" : "border-gray-300"
                        }`}
                />
                {errors.nameOfDiocesanCoordinator && (
                    <p className="text-red-600 text-sm mt-1">
                        ❗{errors.nameOfDiocesanCoordinator.message}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="nameOfDiocese" className="block font-medium text-gray-800 mb-1">
                    NAME OF DIOCESE <span className="text-red-500">*</span>
                </label>
                <select
                    id="nameOfDiocese"
                    defaultValue="-- Select Diocese --"
                    {...register("nameOfDiocese")}
                    className={`w-full border p-2 rounded-md ${errors.nameOfDiocese ? "border-red-500" : "border-gray-300"
                        }`}
                >
                    <option value="-- Select Diocese --" disabled>-- Select Diocese --</option>
                    <option value="fr_john">Diocese 1</option>
                    <option value="fr_paul">Diocese 2</option>
                    <option value="fr_michael">Diocese 3</option>
                    <option value="fr_matthew">Diocese 4</option>
                </select>
                {errors.nameOfDiocese && (
                    <p className="text-red-600 text-sm mt-1">
                        ❗{errors.nameOfDiocese.message}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="nameOfProvince" className="block font-medium text-gray-800 mb-1">
                    NAME OF PROVINCE <span className="text-red-500">*</span>
                </label>
                <select
                    id="nameOfProvince"
                    {...register("nameOfProvince")}
                    className={`w-full border p-2 rounded-md ${errors.nameOfProvince ? "border-red-500" : "border-gray-300"
                        }`}
                >
                    <option value="">-- Select Chaplain --</option>
                    <option value="fr_john">Province 1</option>
                    <option value="fr_paul">Province 2</option>
                    <option value="fr_michael">Province 3</option>
                    <option value="fr_matthew">Province 4</option>
                </select>
                {errors.nameOfProvince && (
                    <p className="text-red-600 text-sm mt-1">
                        ❗{errors.nameOfProvince.message}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="numberOfDiocesanChaplain" className="block font-medium text-gray-800 mb-1">
                    PHONE NUMBER OF DIOCESAN CHAPLAIN <span className="text-red-500">*</span>
                </label>
                <input
                    id="numberOfDiocesanChaplain"
                    type="tel"
                    {...register("numberOfDiocesanChaplain")}
                    placeholder="Diocesan Chaplain's Phone Number"
                    className={`w-full border p-2 rounded-md ${errors.numberOfDiocesanChaplain ? "border-red-500" : "border-gray-300"
                        }`}
                />
                {errors.numberOfDiocesanChaplain && (
                    <p className="text-red-600 text-sm mt-1">
                        ❗{errors.numberOfDiocesanChaplain.message}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="numberOfDiocesanCoordinator" className="block font-medium text-gray-800 mb-1">
                    PHONE NUMBER OF DIOCESAN COORDINATOR <span className="text-red-500">*</span>
                </label>
                <input
                    id="numberOfDiocesanCoordinator"
                    type="tel"
                    {...register("numberOfDiocesanCoordinator")}
                    placeholder="Diocesan Coordinator's Phone Number"
                    className={`w-full border p-2 rounded-md ${errors.numberOfDiocesanCoordinator ? "border-red-500" : "border-gray-300"
                        }`}
                />
                {errors.numberOfDiocesanCoordinator && (
                    <p className="text-red-600 text-sm mt-1">
                        ❗{errors.numberOfDiocesanCoordinator.message}
                    </p>
                )}
            </div>

            <div>
                <label htmlFor="amountPaidForDelegates" className="block font-medium text-gray-800 mb-1">
                    AMOUNT PAID FOR DELEGATES <span className="text-red-500">*</span>
                </label>
                <input
                    id="amountPaidForDelegates"
                    type="tel"
                    {...register("amountPaidForDelegates")}
                    placeholder="Enter amount paid"
                    className={`w-full border p-2 rounded-md ${errors.amountPaidForDelegates ? "border-red-500" : "border-gray-300"
                        }`}
                />
                {errors.amountPaidForDelegates && (
                    <p className="text-red-600 text-sm mt-1">
                        ❗{errors.amountPaidForDelegates.message}
                    </p>
                )}
            </div>

                <hr className={'border-1 border-[#E0E0E0] my-10'}/>

            <div className="">
                <h3 className="text-lg font-semibold mb-4">NAMES OF PARTICIPANTS/DELEGATES:</h3>
                <p>Enter the name(s) of Delegate(s) </p>
                <label htmlFor="Delegate1" className="block font-medium text-gray-800 mb-1">
                    DELEGATE 1 <span className="text-red-500">*</span>
                </label>
                <input
                    id="Delegate1"
                    type="text"
                    {...register("Delegate1")}
                    placeholder="Enter Delegate name"
                    className={`w-full border p-2 rounded-md ${errors.Delegate1 ? "border-red-500" : "border-gray-300"
                        }`}
                />
                {errors.Delegate1 && (
                    <p className="text-red-600 text-sm mt-1">
                        ❗{errors.Delegates1.message}
                    </p>
                )}
            </div>

            <div>
                <h3 htmlFor='specialRequest'>SPECIAL REQUEST/NEEDS (OPTIONAL)</h3>
                <input
                    id="specialRequest"
                    type="text"
                    {...register("specialRequest")}
                    placeholder="State you request/needs"
                    className={`w-full border p-2 rounded-md ${errors.specialRequest ? "border-red-500" : "border-gray-300"
                        }`}
                />
                {errors.specialRequest && (
                    <p className="text-red-600 text-sm mt-1">
                        ❗{errors.specialRequest.message}
                    </p>
                )}
            </div>

            <label>Do you acknowledge that all payments has been made to the best of your knowledge?<span className="text-red-500">*</span></label>
            <label className="flex items-center gap-2">
                <input type="checkbox" {...register("acknowledge")} />
                I acknowledge
            </label>
            {errors.acknowledge && <p>{errors.acknowledge.message}</p>}


            <button className='flex justify-center items-center mt-6 w-full py-3 rounded-lg bg-[#03064B] hover:bg-[#060D9D] text-white' type="submit">Submit</button>

        </form>
    )
}
