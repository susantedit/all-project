import React, { useState, useEffect } from 'react';
import "../selectDrop/select.css";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ClickAwayListener from '@mui/material/ClickAwayListener';

const Select = ({ data, placeholder, icon }) => {
    const [isOpenSelect, setisOpenSelect] = useState(false);
    const [selectedIndex, setselectedIndex] = useState(0);
    const [selectedItem, setselectedItem] = useState(placeholder);
    const [listData, setListData] = useState(data);
    const [listData2, setListData2] = useState(data);

    useEffect(() => {
        setselectedItem(placeholder);
        setselectedIndex(0);
        setListData(data);      // update listData when data changes
        setListData2(data);     // update listData2 when data changes
    }, [placeholder, data]);

    const OpenSelect = () => {
        setisOpenSelect(!isOpenSelect);
    };
    const CloseSelect = (index, name) => {
        setselectedIndex(index);
        setisOpenSelect(false);
        setselectedItem(name);
    };
    const filterList = (e) => {
        const keyword = e.target.value.toLowerCase();
        const list = listData2.filter((item) => {
            return item.toLowerCase().includes(keyword);
        });
        const list2 = list.filter((item, index) => list.indexOf(item) === index);
        setListData(list2);
    };

    return (
        <ClickAwayListener onClickAway={() => setisOpenSelect(false)}>
            <div className="selecrDropwrapper cursor position-relative">
                {icon}
                <span className='openSelect' onClick={OpenSelect}>
                    {selectedItem.length > 16 ? selectedItem.substr(0, 16) + '...' : selectedItem}
                    <KeyboardArrowDownIcon className='arrow' />
                </span>
                {
                    isOpenSelect && (
                        <div className="selectDrop">
                            <div className="searchField">
                                <input type="text" placeholder='search...' onChange={filterList} />
                            </div>
                            <ul className='searchResults'>
                                <li
                                    key={0}
                                    onClick={() => CloseSelect(0, placeholder)}
                                    className={`${selectedIndex === 0 ? 'active' : ''}`}
                                >
                                    {placeholder}
                                </li>
                                {listData.map((item, index) => (
                                    <li
                                        key={index + 1}
                                        onClick={() => CloseSelect(index + 1, item)}
                                        className={`${selectedIndex === index + 1 ? 'active' : ''}`}
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )
                }
            </div>
        </ClickAwayListener>
    );
};

export default Select;