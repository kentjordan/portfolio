// Kent's own code, copied from the notebooks in github.com/kentjordan/ml-from-scratch.
// Change it there first, so the site and the repo stay the same.

export const linearRegression = `class LinearRegressionScratch:

    # Parameters
    w = 0
    b = 0

    def __init__(self, x: pd.Series, y: pd.Series, a=0.1):
        self.x = x
        self.y = y
        self.a = a

    # d/dw J(w, b)
    def __dJw(self, w: float, b: float):
        sum = 0
        for i, xi in self.x.items():
            sum += ((self.w*xi + b)- self.y[i]) * xi

        return sum / (df.shape[0])

    # d/db J(w, b)
    def __dJb(self, w: float, b: float):
        sum = 0
        for i, xi in self.x.items():
            sum += (self.w*xi + b) - self.y[i]

        return sum / (df.shape[0])

    # Train the model with the given dataset
    def fit(self):

        w_values = np.array([])
        b_values = np.array([])

        for i in np.arange(50):
            tmp_w = self.w - (self.a * self.__dJw(self.w, self.b))
            tmp_b = self.b - (self.a * self.__dJb(self.w, self.b))
            self.w = tmp_w
            self.b = tmp_b

            w_values = np.insert(w_values, w_values.shape[0], self.w)
            b_values = np.insert(b_values, b_values.shape[0], self.b)

            if i % 2 == 0:
                clear_output(wait=True)
                plt.plot(w_values, label='w', c='orange')
                plt.plot(b_values, label='b', c='green')
                plt.legend()
                plt.show()

    def predict(self, x: np.ndarray):
        return self.w * x + self.b`;

export const logisticRegression = `def sigmoid(w: np.ndarray, x_i: np.ndarray, b):
    return 1 / (1 + np.exp(-(np.dot(w, x_i) + b)))


def logistic_loss(y_hat: float, y_i: float):
    '''
    # Logistic's Loss Function
    f(x) = 1 / 1 + e^(-z)
    L(f(x), y^(i)) = -y^(i) * log(f(x)) - (1 - y^(i))log(1 - f(x))
    '''
    return -y_i * np.log(y_hat) - (1 - y_i) * np.log(1 - y_hat)


def logistic_cost(x: np.ndarray, y: np.ndarray, w: np.ndarray, b: float):
    '''
    # Cost Function
    J(w, b) = 1/m * sum(L(f, y^(i)))
    '''
    sum = 0
    m = x.shape[0]
    for i in range(m):
        f = sigmoid(w, x[i], b)
        sum += logistic_loss(f, y[i])

    return sum / m


import copy

def logistic_derivatives(x: np.ndarray, y: np.ndarray, w: np.ndarray, b: float):

    m, n = x.shape

    dj_dw = copy.deepcopy(w)
    dj_db = 0

    for i in range(m):
        f = sigmoid(w, x[i], b)
        for j in range(n):
            dj_dw[j] += (f - y[i]) * x[i][j]

        dj_db += (f - y[i])

    dj_dw = dj_dw / m
    dj_db = dj_db / m

    return (dj_dw, dj_db)


def gradient_descent(X_train: np.ndarray, y_train: np.ndarray):

   m, n = X_train.shape

   # Parameters
   w = np.zeros(n)
   b = 0.0
   a = 0.1
   cost_hist = np.zeros(0)

   for i in range(1500):

      dj_dw, dj_db = logistic_derivatives(X_train, y_train, w, b)

      w -= a * dj_dw
      b -= a * dj_db

      if((i % 100) == 0):
         j = logistic_cost(X_train, y_train, w, b)
         cost_hist = np.append(cost_hist, j)
         print("Iteration", i, "|","Cost:", j)

   return (w, b, a, cost_hist)


def predict(x_test: np.ndarray, w: np.ndarray, b: float):

    predictions = []

    for data in x_test:
        logistic = 1 / (1 + np.exp(np.dot(w, data) + b))
        predictions.append(int(logistic <= 0.5 ))

    return np.array(predictions, dtype=np.int8)`;

export const neuralNetwork = `def sigmoid(x_i: np.ndarray, w_i: np.ndarray, b_i: float):
    return 1 / (1 + np.exp(-(np.dot(w_i,x_i) + b_i)))


# Define the Layer (call it Dense Layer, inspired from Tensorflow)
class Dense:
    X: np.ndarray
    units: int
    W: np.ndarray
    b: np.ndarray

    def __init__(self, units: int) -> None:
        self.units = units

    def getUnits(self) -> int:
        return self.units

    def setInput(self, X: np.ndarray) -> None:
        self.input = X

    def setWeights(self, W: np.ndarray) -> None:
        self.W = W

    def setBias(self, b: np.ndarray) -> None:
        self.b = b

    def compute(self) -> None:
        a_out = np.zeros(self.units)
        for j in range(self.units):
            a_out[j] = sigmoid(self.input, self.W.T[j], self.b[j])

        return a_out


# Define Neural Network
def sequential(denses: np.ndarray, xi: np.ndarray):
    for i in range(0, denses.size, 2):
        prev = denses[i]
        prev.setInput(xi)
        prev = denses[i].compute()

        if i + 1 == denses.size:
            return prev

        next = denses[i + 1]
        next.setInput(prev)
        next = next.compute()

        if i == denses.size - 2:
            return next


# Define predict function
def predict(x: np.ndarray):
    prediction = np.zeros(x.shape[0])
    for i in range(prediction.shape[0]):
        prediction[i] = (1 if sequential(denses, x[i]) >= 0.5 else 0)
    return prediction`;
