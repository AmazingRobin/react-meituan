import NavBar from './components/NavBar/index.tsx'
import Menu from './components/Menu/index.tsx'
import Cart from './components/Cart/index.tsx'
import FoodsCategory from './components/FoodsCategory/index.tsx'

import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { fetchFoodsList } from './store/modules/takeaway.ts'

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    // 获取外卖商品列表
    dispatch(fetchFoodsList());
  }, [dispatch]);

  const { foodsList, activeIndex } = useSelector(state => state.foods)
  console.log(foodsList);
  return (
    <div className="home">
      {/* 导航 */}
      <NavBar />

      {/* 内容 */}
      <div className="content-wrap">
        <div className="content">
          <Menu />

          <div className="list-content">
            <div className="goods-list">
              {/* 外卖商品列表 */}
              {foodsList.map((item, index) => {
                return (
                  activeIndex === index &&
                  <FoodsCategory
                    key={item.tag}
                    // 列表标题
                    name={item.name}
                    // 列表商品
                    foods={item.foods}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 购物车 */}
      <Cart />
    </div>
  )
}

export default App
