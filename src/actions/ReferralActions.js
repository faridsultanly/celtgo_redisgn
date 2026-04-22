import axios from "axios";
import { MAIN_API } from "../MAIN_API";
import { changeStateValue } from "../redux/MainReducer";
const apiHeaders = () => {
    return {
        "Authorization": `Bearer ${localStorage.getItem("celtGoMainToken")}`,
        "Accept": "application/json",
        // "Content-Type": "application/json"
    }
}

export const loginAuth = (url, formData) => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    try {
        const resp = await axios.post(`${MAIN_API}/${url}`, formData, {
            headers: apiHeaders()
        });
        dispatch(changeStateValue({ name: 'loader', value: false }));
        console.log("API RESPONSE:", resp.data);
        return resp.data;
    } catch (err) {
        dispatch(changeStateValue({ name: "loader", value: false }));
        console.error("API ERROR:", err.response);
        return { status: "error", message: err.response?.data?.message };
    }
};


export const postNewData = (url, formData) => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return axios.post(`${MAIN_API}/${url}`, formData, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: 'loader', value: false }));
        console.log(resp?.data)
        return "success"
    }).catch(err => {
        dispatch(changeStateValue({ name: "loader", value: false }));
        console.log(err.response)
        return 'error'
    })
}


export const insertNewDataParams = (url, formData) => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return axios.post(`${MAIN_API}/${url}`, formData, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: 'loader', value: false }));
        // console.log(resp?.data)
        return { msg: "success", data: resp?.data }
    }).catch(err => {
        dispatch(changeStateValue({ name: "loader", value: false }));
        console.log(err.response)
        return { msg: 'error', data: err.response?.data?.msg }
    })
}

export const deleteData = (url) => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return axios.delete(`${MAIN_API}/${url}`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: 'loader', value: false }));
        return "success"
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        return 'error'
    })
}

export const getDashboardCounts = () => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/dashboard-counts`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: "dashboardCountsData", value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}

export const getReferralProcess = () => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/earn-guides`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: "referralProcessData", value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}


export const getDashboardReferral = () => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/dashboard-referals`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: "dashboardReferralData", value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}

export const getResponseByStudentReferral = () => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/user-availabes`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: "aiResponseByStudentData", value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}

export const getUserAplieds = () => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/user-applieds`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: "userAppliedsData", value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}

export const getEarningStatus = () => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/earning-status`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: "earningStatusData", value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}

export const getRecentTransaction = (type) => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/earning-transaction?type=${type}`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: `recentTransactionData`, value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}

export const getProgramDetail = (id) => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/program-info/${id}`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: "programDetailData", value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}

export const getProgramTracking = (program_id) => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/user-applid-tracks?program_id=${program_id}`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: "programTrackingData", value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}

export const getRewardsCard = () => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/rewards`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: "rewardsCardData", value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}


export const getCountryComparison = () => async dispatch => {
    dispatch(changeStateValue({ name: "loader", value: true }));
    return await axios.get(`${MAIN_API}/admin-country-difference`, {
        headers: apiHeaders()
    }).then(resp => {
        dispatch(changeStateValue({ name: "countryComparisonData", value: resp?.data }));
        return resp?.data;
    }).catch(err => {
        console.log(err.response)
        dispatch(changeStateValue({ name: "loader", value: false }));
        // dispatch(getErrors(err))
        return "";
    })
}