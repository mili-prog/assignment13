import { useDispatch, useSelector } from "react-redux";
import { setThreshold } from "../features/filters/filterSlice";

const Settings = () => {
  const dispatch = useDispatch();
  const threshold = useSelector(
    (state) => state.filters.threshold
  );

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Settings</h1>
          <p>Configure attendance preferences.</p>
        </div>
      </div>

      <div className="table-card settings-card">
        <h3>Attendance Threshold</h3>
        <p>Students below this percentage will be identified.</p>

        <label htmlFor="threshold">
          Minimum attendance percentage
        </label>

        <input
          id="threshold"
          type="number"
          min="0"
          max="100"
          value={threshold}
          onChange={(e) =>
            dispatch(setThreshold(Number(e.target.value)))
          }
        />

        <p>Current threshold: {threshold}%</p>
      </div>
    </div>
  );
};

export default Settings;