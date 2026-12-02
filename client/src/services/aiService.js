import API from "../api/axios";

const token = () =>
    localStorage.getItem("token");

export const analyzeIncident = (
    title,
    description,
    image,
    location
) => {

    const formData = new FormData();

    // =====================================
    // TITLE
    // =====================================

    formData.append(
        "title",
        title
    );

    // =====================================
    // DESCRIPTION
    // =====================================

    formData.append(
        "description",
        description
    );

    // =====================================
    // GPS LOCATION
    // =====================================

    if (
        location &&
        location.latitude &&
        location.longitude
    ) {

        formData.append(
            "location",
            JSON.stringify({
                latitude: location.latitude,
                longitude: location.longitude
            })
        );

    }

    // =====================================
    // IMAGE
    // =====================================

    if (image) {

        formData.append(
            "image",
            image
        );

    }

    // =====================================
    // DEBUG
    // =====================================

    console.log(
        "========== AI FORM DATA =========="
    );

    for (
        const pair of formData.entries()
    ) {

        console.log(
            pair[0],
            pair[1]
        );

    }

    console.log(
        "=================================="
    );

    // =====================================
    // API REQUEST
    // =====================================

    return API.post(

        "/ai/analyze",

        formData,

        {
            headers: {

                Authorization:
                    `Bearer ${token()}`

            }

        }

    );

};