<%@ page language="java" import="java.util.List,com.demo.beans.Product,com.demo.dao.ProductDao,com.demo.dao.ProductDaoImpl" contentType="text/html; charset=ISO-8859-1"
    pageEncoding="ISO-8859-1"%>
 <%@taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%> 
 <%@page import="java.util.ArrayList"%>

<%@page import="com.demo.dao.ProductDaoImpl" %>
<%@page import="com.demo.beans.Product" %>
<html>
<head>

<title>Orders</title>
<script src="./js/codescript.js"></script>
</head>
<body>

<%-- <%
ProductDaoImpl daoObj = new ProductDaoImpl();
ArrayList<Product> tempList =daoObj.getProductList() ;
pageContext.setAttribute("plis",tempList);
%> --%>
<h1>Product List</h1>
<br>
<form method="post" ><!-- action="CalculateShippingCost"> -->
<table border=1>
<tr bgcolor="00FF7F">
			<th><b>Product Id</b></th>
			<th><b>Price</b></th>
			<th><b>Category</b></th>
			<th><b>Quantity</b></th>
			<th><b>Total Price</b></th>
			<th><b>Action</b></th>
		</tr>
		
		 <%
		    ProductDao pdao=new ProductDaoImpl();
		    ArrayList<Product> tempList=  pdao.getProductList();
		   
		    pageContext.setAttribute("plis",tempList);
			/* request.setAttribute("plis", plis); */
		 
    for(Product p : tempList){ %>   	 
    <tr>
    <td><%=p.getPid() %></td>
    <td id="price" value="p.getPrice()"><%=p.getPprice() %></td>
    <td><%=p.getCategory() %></td>
    <td><input type="number" name="qty" id="qty"/></td>
   <!--  <td><a href="#">AddProduct</a></td> -->
   <%--  <c:set var="qty" value="${param.quantity}"/>
			<td><c:out value="${(product.pprice)*qty}"/></td> --%>
			
	<td><%=p.getPprice() %></td>
    <td><input type="checkbox" name="checkedProducts" value=p.getPid()></td>
    </tr>	 
    	
    <% } %> 

</table>
<br><br>
<button type="button" name="btn" onclick="totalprice()">Add Products</button>
<div id="mydiv">
</div>
 <input type="submit" value="Calculate Shipping Cost"> 

</form>

</body>
</html>