export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/material/index',
    'pages/blending/index',
    'pages/cellar/index',
    'pages/workshop/index',
    'pages/order/index',
    'pages/customer/index',
    'pages/sales/index',
    'pages/traceability/index',
    'pages/recipe-detail/index',
    'pages/order-add/index',
    'pages/trial/index',
    'pages/customer-detail/index',
    'pages/order-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#8B4513',
    navigationBarTitleText: '香韵阁',
    navigationBarTextStyle: 'white',
    backgroundColor: '#FAF5EF'
  },
  tabBar: {
    color: '#8D6E63',
    selectedColor: '#8B4513',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '香方库'
      },
      {
        pagePath: 'pages/material/index',
        text: '原料库'
      },
      {
        pagePath: 'pages/blending/index',
        text: '配香'
      },
      {
        pagePath: 'pages/cellar/index',
        text: '窖藏'
      },
      {
        pagePath: 'pages/workshop/index',
        text: '工作台'
      }
    ]
  }
})
