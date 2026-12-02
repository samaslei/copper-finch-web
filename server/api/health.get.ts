export default defineEventHandler(() => {
  return {
    data: {
      status: 'ok',
    },
    feedback: {
      opCode: 'SUCCESS',
      message: 'Web service is healthy.',
    },
  }
})
