
import React, { useEffect, useState } from 'react';
import { FaGlobeEurope, FaUniversity, FaChartBar, FaSearch } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { changeStateValue } from '../../redux/MainReducer';
import { getPublicCountries, getPublicEduDegree, getPublicSections } from '../../actions/PublicActions';

const NewMainSection = () => {
    const dispatch = useDispatch();

    const publicCountries = useSelector(state => state.Data.publicCountries);
    const publicSections = useSelector(state => state.Data.publicSections);
    const publicEducationDegree = useSelector(state => state.Data.publicEducationDegree);
    const compareCountriesModal = useSelector(state => state.Data.compareCountriesModal);


    useEffect(() => {
        dispatch(getPublicCountries(100));
        dispatch(getPublicSections(100));
        dispatch(getPublicEduDegree());
    }, [dispatch]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        dispatch(
            changeStateValue({
                name: `compareCountriesModal.${name}`,
                value: value,
            })
        );
    };

    const openCompareModal = () => {
        dispatch(changeStateValue({ name: "compareCountriesModal.type", value: "compare" }));
        dispatch(changeStateValue({ name: "compareCountriesModal.position", value: true }));
    };

    const openOfferModal = () => {
        dispatch(changeStateValue({ name: "compareCountriesModal.type", value: "offer" }));
        dispatch(changeStateValue({ name: "compareCountriesModal.position", value: true }));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl leading-[120%] font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-[#EE7100]">
                        Xaricdə təhsil seçimlərinizi kəşf edin
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                        Süni intellektimiz sizi dünyadakı ən yaxşı universitetlərlə uyğunlaşdıracaq. Saniyələr içində sizə uyğun proqram və təqaüd imkanlarını kəşf edin.
                    </p>
                </div>

                {/* Options Container */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                    {/* Country Comparison Card */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden relative transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-600 to-[#EE7100]"></div>
                        <div className="p-8">
                            <h2 className="text-2xl font-bold text-blue-700 mb-6 flex items-center gap-3">
                                <FaGlobeEurope className="text-#193695" />
                                Ölkələri Müqayisə Edin
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <label htmlFor="first_country_id" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Birinci ölkə:
                                    </label>
                                    <select
                                        id="first_country_id"
                                        name="first_country_id"
                                        value={compareCountriesModal.first_country_id}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                                        required
                                    >
                                        <option value="">Seçim edin...</option>
                                        {publicCountries?.map((data) => (
                                            <option key={data?.id} value={data?.id}>
                                                {data?.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="second_country_id" className="block text-sm font-semibold text-gray-700 mb-2">
                                        İkinci ölkə:
                                    </label>
                                    <select
                                        id="second_country_id"
                                        name="second_country_id"
                                        value={compareCountriesModal.second_country_id}

                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                                        required
                                    >
                                        <option value="">Seçim edin...</option>
                                        {publicCountries?.map((data) => (
                                            <option key={data?.id} value={data?.id}>
                                                {data?.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <button
                                    onClick={openCompareModal}
                                    // disabled={!formData.first_country_id || !formData.second_country_id}
                                    className={`w-full py-4 px-6 rounded-lg font-semibold flex items-center justify-center gap-3 bg-[#1447e6] text-[#fff]`}
                                >
                                    <FaChartBar />
                                    Müqayisəni görün
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* University Offer Card */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden relative transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-600 to-[#EE7100]"></div>
                        <div className="p-8">
                            <h2 className="text-2xl font-bold text-blue-700 mb-6 flex items-center gap-3">
                                <FaUniversity className="text-#193695" />
                                Universitet Təklifləri
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <label htmlFor="subject_id" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Təhsil sahəsi:
                                    </label>
                                    <select
                                        id="subject_id"
                                        name="subject_id"
                                        value={compareCountriesModal.subject_id}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                                        required
                                    >
                                        <option value="">Seçim edin...</option>
                                        {publicSections?.map((data) => (
                                            <option key={data?.id} value={data?.id}>{data?.title}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="degree_id" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Dərəcə səviyyəsi:
                                    </label>
                                    <select
                                        id="degree_id"
                                        name="degree_id"
                                        onChange={handleChange}
                                        value={compareCountriesModal.degree_id}

                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                                        required
                                    >
                                        <option value="">Seçim edin...</option>
                                        {publicEducationDegree
                                            ?.filter((data) => data?.id !== 4)
                                            ?.map((data) => (
                                                <option key={data?.id} value={data?.id}>{data?.name}</option>
                                            ))
                                        }
                                    </select>
                                </div>

                                <button
                                    onClick={openOfferModal}
                                    // disabled={!formData.subject_id || !formData.degree_id}
                                    className={`w-full py-4 px-6 rounded-lg font-semibold flex items-center justify-center gap-3 bg-[#1447e6] text-[#fff]`}
                                >
                                    <FaSearch />
                                    Təklifləri görün
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewMainSection;
