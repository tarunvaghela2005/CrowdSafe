function ReportModal({ report, close }) {


    if (!report)
        return null;



    return (

        <div
            style={{
                position: "fixed",
                top: "20%",
                left: "30%",
                width: "40%",
                background: "white",
                padding: "20px",
                zIndex: 1000,
                boxShadow: "0 0 10px gray"
            }}
        >


            <h2>
                📄 Report Details
            </h2>


            <p>
                <b>Title:</b>
                {report.title}
            </p>


            <p>
                <b>Description:</b>
                {report.description}
            </p>


            <p>
                <b>Status:</b>
                {report.status}
            </p>


            <p>
                <b>Priority:</b>
                {report.priority}
            </p>


            <button
                onClick={close}
            >

                Close

            </button>


        </div>

    );


}


export default ReportModal;