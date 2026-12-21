import { FilterIcon, SearchIcon } from "@/components/Icons";
import { useState } from "react";
import { Collapse } from "react-bootstrap";

const Search = ({
  filterData,
  setFilterData,
  handleFilter,
  setFinalFilterData,
}) => {
  const [filterOpen, setFilterOpen] = useState(false);

  const handleReset = () => {
    setFilterData({
      day: [],
      offerType: "",
      selectType: [],
    });
    setFinalFilterData({
      day: [],
      offerType: "",
      selectType: [],
    });
    setFilterOpen(false);
    const timer = setTimeout(() => {
      setFilterOpen(true);
    }, 0);
    return () => clearTimeout(timer);
  };

  return (
    <>
      <div className="mb-4">
        <form className="search-form">
          <div
            className="search-form-group search-form-group-2"
            onClick={() => {
              setFilterOpen(!filterOpen);
            }}
          >
            <input type="text" readOnly className="form-control" />
            <button className="no-gutter search-icon" type="submit">
              <SearchIcon />
            </button>
            {/* <button className="no-gutter calendar-icon" type="button">
						<CalendarIcon />
					</button> */}
            <button className="no-gutter filter-icon" type="button">
              <FilterIcon />
            </button>
          </div>
        </form>
      </div>
      <div className={`search-filter-area ${filterOpen ? "active" : ""}`}>
        <div className="inner-div">
          <span
            className="backdrop"
            onClick={() => setFilterOpen(!filterOpen)}
          />
          <div className="mt-auto w-100">
            <Collapse in={filterOpen}>
              <div className="search-filter-wrapper position-relative">
                <form onSubmit={handleFilter} onReset={handleReset}>
                  <div className="search-filter-header">
                    <span
                      className="close-bar"
                      onClick={() => setFilterOpen(!filterOpen)}
                    />
                    <h5 className="m-0">Filters</h5>
                    <button className="no-gutter text-base" type="reset">
                      Reset
                    </button>
                  </div>
                  <div className="py-4 px-20">
                    <div className="search-filter-item pb-4">
                      <h6 className="m-0 font-medium mb-3">Day of the week</h6>
                      <div className="d-flex flex-wrap gap-2">
                        {days.map((item, index) => (
                          <div className="days-filter-item" key={index}>
                            <input
                              type="checkbox"
                              id={item.value}
                              name={item.value}
                              value={item.value}
                              checked={filterData.day.includes(item.value)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFilterData({
                                    ...filterData,
                                    day: [...filterData.day, e.target.value],
                                  });
                                } else {
                                  setFilterData({
                                    ...filterData,
                                    day: filterData.day.filter(
                                      (item) => item !== e.target.value
                                    ),
                                  });
                                }
                              }}
                            />
                            <label htmlFor={item.value} className="m-0">
                              {item.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="search-filter-item pb-4">
                      <h6 className="m-0 font-medium mb-3">Offer Type</h6>
                      <div className="d-flex flex-wrap gap-2">
                        {offerType.map((item, index) => (
                          <div className="offer-type-item" key={index}>
                            <input
                              type="radio"
                              id={item.value}
                              name={"offerType"}
                              value={item.value}
                              checked={filterData.offerType === item.value}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFilterData({
                                    ...filterData,
                                    offerType: e.target.value,
                                  });
                                }
                              }}
                            />
                            <label htmlFor={item.value} className="m-0">
                              {item.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="search-filter-item pb-4">
                      <h6 className="m-0 font-medium mb-3">Select Type</h6>
                      <div className="d-flex flex-wrap gap-2">
                        {selectType.map((item, index) => (
                          <div className="offer-type-item" key={index}>
                            <input
                              type="checkbox"
                              id={item.value}
                              name={item.value}
                              value={item.value}
                              checked={filterData.selectType.includes(
                                item.value
                              )}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFilterData({
                                    ...filterData,
                                    selectType: [
                                      ...filterData.selectType,
                                      e.target.value,
                                    ],
                                  });
                                } else {
                                  setFilterData({
                                    ...filterData,
                                    selectType: filterData.selectType.filter(
                                      (item) => item !== e.target.value
                                    ),
                                  });
                                }
                              }}
                            />
                            <label htmlFor={item.value} className="m-0">
                              {item.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="header-btn w-100 no-gutter"
                    >
                      Apply Filters
                    </button>
                  </div>
                </form>
              </div>
            </Collapse>
          </div>
        </div>
      </div>
    </>
  );
};

const days = [
  {
    value: "Sunday",
    label: "Su",
  },
  {
    value: "Monday",
    label: "Mon",
  },
  {
    value: "Tuesday",
    label: "Tue",
  },
  {
    value: "Wednesday",
    label: "Wed",
  },
  {
    value: "Thursday",
    label: "Thu",
  },
  {
    value: "Friday",
    label: "Fri",
  },
  {
    value: "Saturday",
    label: "Sa",
  },
];
const offerType = [
  {
    label: "Online",
    value: "online",
  },
  {
    label: "In-person",
    value: "in-person",
  },
];
const selectType = [
  {
    label: "Restaurants",
    value: "Restaurants",
  },
  {
    label: "Shopping",
    value: "Shopping",
  },
  {
    label: "Desserts",
    value: "Desserts",
  },
  {
    label: "Beauty",
    value: "Beauty",
  },
  {
    label: "Bars",
    value: "Bars",
  },
  {
    label: "Clubs",
    value: "Clubs",
  },
  {
    label: "Others",
    value: "Others",
  },
];

export default Search;
