import { useState } from "react";
import Navbar from "../../../components/Navbar/Navbar";
import "./ContributionForm.css";
import Footer from "../../../components/Footer/Footer";

import { postContribution } from "../../../apis/contribution";
import { BASE_URL } from "../../../utils/constants";

const ContributionForm = () => {
  const [contribution, setContribution] = useState({});
  const [response, setResponse] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const contributeHandler = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const response = await postContribution(contribution);
    setResponse(response);
    setSubmitting(false);
  };

  return (
    <>
      <title>Contribute | Unitastic</title>
      <link rel="canonical" href={BASE_URL + "/contribute"} />

      <Navbar />
      <div className="container contribution-form">
        <div className="row d-flex justify-content-center p-3">
          <div className="col-lg-6 shadow bg-white rounded-3 p-3">
            <h3 className="text-center">Contribute</h3>
            <p>
              Contribute to Unitastic by adding any missing materials, previous
              question papers, textbooks or presentations.
            </p>
            <hr />
            <form onSubmit={contributeHandler}>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Name"
                  maxLength={200}
                  onChange={(e) =>
                    setContribution({ ...contribution, name: e.target.value })
                  }
                  required
                />
                <label htmlFor="name">Name*</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Email"
                  maxLength={320}
                  onChange={(e) =>
                    setContribution({ ...contribution, email: e.target.value })
                  }
                  required
                />
                <label htmlFor="email">Email*</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="semester"
                  placeholder="Semester"
                  maxLength={50}
                  onChange={(e) =>
                    setContribution({
                      ...contribution,
                      semester: e.target.value,
                    })
                  }
                  required
                />
                <label htmlFor="semester">Semester*</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="department"
                  placeholder="Department"
                  maxLength={200}
                  onChange={(e) =>
                    setContribution({
                      ...contribution,
                      department: e.target.value,
                    })
                  }
                  required
                />
                <label htmlFor="department">Department*</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="course"
                  placeholder="Course"
                  maxLength={200}
                  onChange={(e) =>
                    setContribution({ ...contribution, course: e.target.value })
                  }
                  required
                />
                <label htmlFor="course">Course*</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="driveurl"
                  placeholder="Drive URL"
                  maxLength={2048}
                  onChange={(e) =>
                    setContribution({
                      ...contribution,
                      driveurl: e.target.value,
                    })
                  }
                  required
                />
                <label htmlFor="driveurl">Drive URL*</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="info"
                  placeholder="Info"
                  maxLength={5000}
                  onChange={(e) =>
                    setContribution({ ...contribution, info: e.target.value })
                  }
                />
                <label htmlFor="info">Additional Info (if any)</label>
              </div>
              <p className="form-text">
                * Fields marked with an asterisk are mandatory.
              </p>
              <button
                className={
                  "btn btn-primary rounded-5 mb-3" +
                  (submitting ? " disabled" : "")
                }
                type="submit"
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
              <div className="text-center mt-3">{response}</div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContributionForm;
